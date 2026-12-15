import { NextResponse, type NextRequest } from "next/server";
import { esc, letter, sendEmail, textOf } from "@/lib/email";
import { publicEnv } from "@/lib/env";
import { notifySchema } from "@/lib/schemas";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { supabaseServer } from "@/lib/supabase/server";

// Called after a message is sent. Emails the other side about unread
// messages if they aren't in the portal right now. Grouped: at most one
// email per person per chat every QUIET_MIN minutes, so a burst of ten
// messages sends one email.
const QUIET_MIN = 15;
const ONLINE_SEC = 90;

export async function POST(request: NextRequest) {
  const parsed = notifySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  const clientId = parsed.data.client_id;

  // Who is asking, and may they post in this chat? (Checked with their own RLS.)
  const supabase = await supabaseServer();
  const { data: claims } = await supabase.auth.getClaims();
  const senderId = claims?.claims?.sub;
  if (!senderId) return NextResponse.json({ error: "Sign in" }, { status: 401 });
  const { data: canPost } = await supabase.rpc("can_access_chat", { p_client: clientId });
  if (!canPost) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const admin = supabaseAdmin();
  const { data: client } = await admin.from("clients").select("profile_id, assigned_dev_id, company_name").eq("profile_id", clientId).single();
  if (!client) return NextResponse.json({ ok: true });

  // The other side: the client if the team wrote, otherwise the developer.
  const recipientId = senderId === clientId ? client.assigned_dev_id : clientId;
  if (!recipientId || recipientId === senderId) return NextResponse.json({ ok: true });

  const [{ data: recipient }, { data: sender }, { data: alert }] = await Promise.all([
    admin.from("profiles").select("id, full_name, last_seen_at").eq("id", recipientId).single(),
    admin.from("profiles").select("full_name").eq("id", senderId).single(),
    admin.from("chat_alerts").select("last_sent_at").eq("recipient_id", recipientId).eq("client_id", clientId).maybeSingle(),
  ]);
  if (!recipient) return NextResponse.json({ ok: true });

  const now = Date.now();
  const seen = recipient.last_seen_at ? new Date(recipient.last_seen_at).getTime() : 0;
  if (now - seen < ONLINE_SEC * 1000) return NextResponse.json({ skipped: "online" });
  if (alert && now - new Date(alert.last_sent_at).getTime() < QUIET_MIN * 60_000) return NextResponse.json({ skipped: "grouped" });

  // Unread messages for the recipient in this chat.
  const unreadQuery = admin.from("messages").select("id", { count: "exact", head: true }).eq("client_id", clientId).is("read_at", null);
  const { count } = await (recipientId === clientId ? unreadQuery.neq("sender_id", clientId) : unreadQuery.eq("sender_id", clientId));
  if (!count) return NextResponse.json({ skipped: "read" });

  const { data: user } = await admin.auth.admin.getUserById(recipientId);
  const to = user?.user?.email;
  if (!to) return NextResponse.json({ ok: true });

  // Claim the slot before sending, so two requests at once send one email.
  const cutoff = new Date(now - QUIET_MIN * 60_000).toISOString();
  const { data: claimed } = alert
    ? await admin.from("chat_alerts").update({ last_sent_at: new Date(now).toISOString() }).eq("recipient_id", recipientId).eq("client_id", clientId).lt("last_sent_at", cutoff).select()
    : await admin.from("chat_alerts").upsert({ recipient_id: recipientId, client_id: clientId, last_sent_at: new Date(now).toISOString() }, { onConflict: "recipient_id,client_id", ignoreDuplicates: true }).select();
  if (!claimed?.length) return NextResponse.json({ skipped: "grouped" });

  const who = sender?.full_name || "Your Tessy developer";
  const where = recipientId === clientId ? "/dashboard?chat=1" : `/inbox?c=${clientId}`;
  const href = `${publicEnv.NEXT_PUBLIC_SITE_URL}${where}`;
  const plural = count === 1 ? "a new message" : `${count} new messages`;
  const about = recipientId === clientId ? "" : ` about ${client.company_name || "a client"}`;

  try {
    await sendEmail(
      to,
      `${who} sent you ${plural}`,
      letter({
        kind: "Message",
        heading: count === 1 ? "You have a reply" : `You have ${count} replies`,
        body: `<b style="font-weight:700;color:#000">${esc(who)}</b> wrote to you${esc(about)}. The chat lives in the portal — open it to read and answer.`,
        button: { label: "Open the chat", href },
        note: "We only email when you're away from the portal, at most once every 15 minutes.",
        preheader: `${who} wrote to you${about}.`,
      }),
      textOf([`${who} sent you ${plural}${about}.`, "", `Open the chat: ${href}`]),
      `chat-alert/${recipientId}/${clientId}/${Math.floor(now / (QUIET_MIN * 60_000))}`,
    );
  } catch (e) {
    console.error("[notify]", e);
    return NextResponse.json({ error: "Email failed" }, { status: 502 });
  }
  return NextResponse.json({ sent: true });
}
