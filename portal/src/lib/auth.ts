import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";
import type { Profile, Role } from "@/lib/database.types";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { supabaseServer } from "@/lib/supabase/server";

export const HOME: Record<Role, string> = { client: "/dashboard", developer: "/inbox", admin: "/admin" };

// Accounts made before the portal's sign-up trigger existed have no profile
// (or no clients row). Create them the way the trigger would, as a client.
async function createMissingProfile(id: string, meta: Record<string, unknown>) {
  const text = (k: string) => (typeof meta[k] === "string" ? (meta[k] as string) : null);
  const admin = supabaseAdmin();
  const { error } = await admin.from("profiles").upsert({ id, full_name: text("full_name"), business: text("business"), role: "client" }, { onConflict: "id", ignoreDuplicates: true });
  if (error) throw new Error(`repair: ${error.code ?? ""} ${error.message}`);
  const { data: dev } = await admin.rpc("least_busy_developer");
  await admin
    .from("clients")
    .upsert({ profile_id: id, company_name: text("company_name") ?? text("business"), assigned_dev_id: dev ?? null }, { onConflict: "profile_id", ignoreDuplicates: true });
}

const lastProfileProblem = new Map<string, string>();

// The signed-in user and their profile, once per request.
export const currentProfile = cache(async (): Promise<Profile | null> => {
  const supabase = await supabaseServer();
  const { data } = await supabase.auth.getClaims();
  const id = data?.claims?.sub;
  if (!id) return null;
  const read = () => supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  let { data: profile, error } = await read();
  let healError = "";
  if (!profile) {
    await createMissingProfile(id, (data.claims.user_metadata as Record<string, unknown>) ?? {}).catch((e: unknown) => {
      healError = e instanceof Error ? e.message : String(e);
    });
    ({ data: profile, error } = await read());
  }
  if (!profile || !(profile.role in HOME)) {
    // Why, for the login page: the read error, the repair error, or a bad role.
    lastProfileProblem.set(id, error ? `${error.code ?? ""} ${error.message}` : healError || (profile ? `role "${profile.role}"` : "no row"));
    return null;
  }
  return profile;
});

// Page guard. The proxy already redirects; this is the real check.
export async function requireRole(...roles: Role[]): Promise<Profile> {
  const profile = await currentProfile();
  if (!profile) {
    // Signed in but still no readable profile: say so, don't bounce.
    const supabase = await supabaseServer();
    const { data } = await supabase.auth.getClaims();
    const sub = data?.claims?.sub;
    if (!sub) redirect("/login");
    const why = (lastProfileProblem.get(sub) ?? "").slice(0, 160);
    redirect(`/login?error=profile&why=${encodeURIComponent(why)}&uid=${sub.slice(0, 8)}`);
  }
  if (!roles.includes(profile.role)) redirect(HOME[profile.role]);
  return profile;
}
