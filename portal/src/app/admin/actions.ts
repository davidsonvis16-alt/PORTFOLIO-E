"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { esc, letter, sendEmail } from "@/lib/email";
import { publicEnv } from "@/lib/env";
import { fieldErrors, inviteSchema, reassignSchema, type FormState } from "@/lib/schemas";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { supabaseServer } from "@/lib/supabase/server";

export async function reassign(_: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const parsed = reassignSchema.safeParse(Object.fromEntries(fd.entries()));
  if (!parsed.success) return { error: "Pick a developer." };
  // The admin's own session: RLS and the guard trigger both check is_admin().
  const supabase = await supabaseServer();
  const { error } = await supabase
    .from("clients")
    .update({ assigned_dev_id: parsed.data.dev_id || null })
    .eq("profile_id", parsed.data.client_id);
  if (error) return { error: error.message };
  revalidatePath("/admin");
  return { ok: "Saved." };
}

// Developers join only by invite: an account is made, its role set to
// developer, and we email the link ourselves.
export async function inviteDeveloper(_: FormState, fd: FormData): Promise<FormState> {
  await requireRole("admin");
  const parsed = inviteSchema.safeParse(Object.fromEntries(fd.entries()));
  if (!parsed.success) return fieldErrors(parsed.error);
  const { email, full_name } = parsed.data;
  const admin = supabaseAdmin();

  const { data, error } = await admin.auth.admin.generateLink({ type: "invite", email, options: { data: { full_name } } });
  if (error || !data.user) return { error: error?.message.includes("already") ? "That email already has an account." : "Couldn't create the invite." };

  // The sign-up trigger made them a client; turn that into a developer.
  const id = data.user.id;
  const up = await admin.from("profiles").update({ role: "developer", full_name }).eq("id", id);
  if (up.error) return { error: up.error.message };
  await admin.from("clients").delete().eq("profile_id", id);

  const link = `${publicEnv.NEXT_PUBLIC_SITE_URL}/auth/confirm?${new URLSearchParams({ token_hash: data.properties.hashed_token, type: "invite" })}`;
  try {
    await sendEmail(
      email,
      "You're invited to the Tessy portal",
      letter({
        heading: "Welcome to Tessy",
        body: `Hi ${esc(full_name.split(" ")[0])}, you've been added as a developer. Tap below to choose a password. The link works once and expires in 24 hours.`,
        button: "Set my password",
        href: link,
      }),
      `Hi ${full_name}, you've been added as a developer on the Tessy portal.\n\nChoose a password: ${link}`,
    );
  } catch {
    return { error: "The account was made but the email didn't send. Check RESEND_API_KEY and ALERT_FROM." };
  }
  revalidatePath("/admin");
  return { ok: `Invite sent to ${email}.` };
}
