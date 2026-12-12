import type { Metadata } from "next";
import { Online } from "@/components/Online";
import { Shell } from "@/components/Shell";
import type { Person } from "@/components/chat/Chat";
import { requireRole } from "@/lib/auth";
import { uuid } from "@/lib/schemas";
import { supabaseServer } from "@/lib/supabase/server";
import { InboxView, type Row } from "./InboxView";

export const metadata: Metadata = { title: "Inbox" };

export default async function Inbox({ searchParams }: PageProps<"/inbox">) {
  const me = await requireRole("developer", "admin");
  const supabase = await supabaseServer();
  const { c } = await searchParams;
  const pick = uuid.safeParse(c);

  // A developer sees their own clients; an admin sees everyone (RLS agrees).
  let clientsQuery = supabase.from("clients").select("profile_id, company_name, created_at");
  if (me.role === "developer") clientsQuery = clientsQuery.eq("assigned_dev_id", me.id);
  const { data: clients } = await clientsQuery;
  const ids = (clients ?? []).map((x) => x.profile_id);

  const [{ data: profiles }, { data: recent }] = await Promise.all([
    ids.length ? supabase.from("profiles").select("id, full_name, avatar_url").in("id", ids) : Promise.resolve({ data: [] }),
    ids.length
      ? supabase.from("messages").select("client_id, sender_id, body, attachment_path, created_at, read_at").in("client_id", ids).order("created_at", { ascending: false }).limit(3000)
      : Promise.resolve({ data: [] }),
  ]);

  const byId = new Map((profiles ?? []).map((p) => [p.id, p]));
  const rows: Row[] = (clients ?? []).map((cl) => {
    const msgs = (recent ?? []).filter((m) => m.client_id === cl.profile_id);
    const last = msgs[0];
    const p = byId.get(cl.profile_id);
    return {
      id: cl.profile_id,
      name: p?.full_name ?? null,
      company: cl.company_name,
      avatar_url: p?.avatar_url ?? null,
      last: last ? { body: last.body, attachment: Boolean(last.attachment_path), at: last.created_at, fromClient: last.sender_id === cl.profile_id } : null,
      unread: msgs.filter((m) => m.sender_id === cl.profile_id && !m.read_at).length,
    };
  });
  rows.sort((a, b) => (b.last?.at ?? "").localeCompare(a.last?.at ?? ""));

  let selected = null;
  if (pick.success && ids.includes(pick.data)) {
    const { data: messages } = await supabase.from("messages").select("*").eq("client_id", pick.data).order("created_at", { ascending: true }).limit(300);
    const senders = [...new Set((messages ?? []).map((m) => m.sender_id))];
    const { data: senderProfiles } = senders.length ? await supabase.from("profiles").select("id, full_name, avatar_url").in("id", senders) : { data: [] };
    const people: Record<string, Person> = { [me.id]: { name: me.full_name, avatar_url: me.avatar_url } };
    for (const p of senderProfiles ?? []) people[p.id] = { name: p.full_name, avatar_url: p.avatar_url };
    selected = { id: pick.data, messages: messages ?? [], people };
  }

  return (
    <Shell me={me} wide>
      <Online id={me.id} />
      <InboxView me={{ id: me.id, role: me.role }} rows={rows} selected={selected} />
    </Shell>
  );
}
