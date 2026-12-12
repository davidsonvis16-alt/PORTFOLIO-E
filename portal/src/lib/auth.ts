import "server-only";

import { redirect } from "next/navigation";
import { cache } from "react";
import type { Profile, Role } from "@/lib/database.types";
import { supabaseServer } from "@/lib/supabase/server";

export const HOME: Record<Role, string> = { client: "/dashboard", developer: "/inbox", admin: "/admin" };

// The signed-in user and their profile, once per request.
export const currentProfile = cache(async (): Promise<Profile | null> => {
  const supabase = await supabaseServer();
  const { data } = await supabase.auth.getClaims();
  const id = data?.claims?.sub;
  if (!id) return null;
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", id).single();
  return profile ?? null;
});

// Page guard. The proxy already redirects; this is the real check.
export async function requireRole(...roles: Role[]): Promise<Profile> {
  const profile = await currentProfile();
  if (!profile) redirect("/login");
  if (!roles.includes(profile.role)) redirect(HOME[profile.role]);
  return profile;
}
