"use server";

import { revalidatePath } from "next/cache";
import { requireRole } from "@/lib/auth";
import { esc, letter, sendBatch, sendEmail, textOf } from "@/lib/email";
import { publicEnv } from "@/lib/env";
import { fieldErrors, inviteSchema, promoSchema, reassignSchema, type FormState } from "@/lib/schemas";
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
        kind: "Welcome",
        heading: "Welcome to Tessy",
        body: `Hi ${esc(full_name.split(" ")[0])}, you've been added as a developer. Tap below to choose a password. The link works once and expires in 24 hours.`,
        button: { label: "Set my password", href: link },
        preheader: "You've been added as a developer on the Tessy portal.",
      }),
      `Hi ${full_name}, you've been added as a developer on the Tessy portal.\n\nChoose a password: ${link}`,
    );
  } catch {
    return { error: "The account was made but the email didn't send. Check RESEND_API_KEY and ALERT_FROM." };
  }
  revalidatePath("/admin");
  return { ok: `Invite sent to ${email}.` };
}

// Promotions and news: one letter to every client, each sent on its own so
// nobody sees anyone else's address. Chat stays in the portal; email is for
// reminders and offers only.
export async function emailClients(_: FormState, fd: FormData): Promise<FormState> {
  const me = await requireRole("admin");
  const parsed = promoSchema.safeParse(Object.fromEntries(fd.entries()));
  if (!parsed.success) return fieldErrors(parsed.error);
  const { subject, heading, message, button_label, button_url, test } = parsed.data;
  const admin = supabaseAdmin();

  let to: { email: string; name: string | null }[] = [];
  if (test) {
    const { data } = await admin.auth.admin.getUserById(me.id);
    if (data.user?.email) to = [{ email: data.user.email, name: me.full_name }];
  } else {
    const { data: clients } = await admin.from("clients").select("profile_id");
    const ids = new Set((clients ?? []).map((c) => c.profile_id));
    const { data: profiles } = await admin.from("profiles").select("id, full_name").in("id", [...ids]);
    const names = new Map((profiles ?? []).map((p) => [p.id, p.full_name]));
    for (let page = 1; page < 50; page++) {
      const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (error) return { error: "Couldn't read the client list." };
      for (const u of data.users) if (ids.has(u.id) && u.email && u.email_confirmed_at) to.push({ email: u.email, name: names.get(u.id) ?? null });
      if (data.users.length < 1000) break;
    }
  }
  if (!to.length) return { error: test ? "Your account has no email." : "No clients with a confirmed email yet." };

  const mails = to.map((p) => {
    const first = p.name?.trim().split(/\s+/)[0];
    const hi = first ? `Hi ${first},\n\n` : "";
    return {
      to: p.email,
      subject,
      html: letter({
        kind: "From Tessy",
        heading,
        body: esc(hi + message),
        button: button_label && button_url ? { label: button_label, href: button_url } : undefined,
        note: "You get these because you're a Tessy client. Reply STOP and we won't send offers again.",
        preheader: message.slice(0, 120),
      }),
      text: textOf([hi + message, ...(button_label && button_url ? ["", `${button_label}: ${button_url}`] : []), "", "Reply STOP and we won't send offers again."]),
    };
  });
  try {
    const n = await sendBatch(mails);
    return { ok: test ? `Test sent to ${to[0].email}.` : `Sent to ${n} client${n === 1 ? "" : "s"}.` };
  } catch {
    return { error: "The emails didn't send. Check RESEND_API_KEY and ALERT_FROM." };
  }
}
