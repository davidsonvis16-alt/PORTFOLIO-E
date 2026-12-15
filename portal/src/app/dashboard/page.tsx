import type { Metadata } from "next";
import { DevCard } from "@/components/DevCard";
import { FilesList } from "@/components/FilesList";
import { Online } from "@/components/Online";
import { Shell } from "@/components/Shell";
import type { Person } from "@/components/chat/Chat";
import { ChatBubble, OpenChatButton } from "@/components/chat/ChatBubble";
import { pillSolid } from "@/components/ui";
import { requireRole } from "@/lib/auth";
import { supabaseServer } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Your project" };

const STAGES = ["Brief", "Design", "Build", "Review", "Live"] as const;

export default async function Dashboard({ searchParams }: PageProps<"/dashboard">) {
  const { chat } = await searchParams;
  const me = await requireRole("client");
  const supabase = await supabaseServer();

  const { data: client } = await supabase.from("clients").select("profile_id, assigned_dev_id, company_name").eq("profile_id", me.id).single();
  const devId = client?.assigned_dev_id ?? null;

  const [{ data: dev }, { data: messages }] = await Promise.all([
    devId ? supabase.from("profiles").select("id, full_name, avatar_url").eq("id", devId).single() : Promise.resolve({ data: null }),
    supabase.from("messages").select("*").eq("client_id", me.id).order("created_at", { ascending: true }).limit(300),
  ]);
  const list = messages ?? [];

  // Everyone who has written here (the developer, or an admin stepping in).
  const senderIds = [...new Set(list.map((m) => m.sender_id))].filter((id) => id !== me.id && id !== devId);
  const { data: others } = senderIds.length ? await supabase.from("profiles").select("id, full_name, avatar_url").in("id", senderIds) : { data: [] };
  const people: Record<string, Person> = { [me.id]: { name: me.full_name, avatar_url: me.avatar_url } };
  if (dev) people[dev.id] = { name: dev.full_name, avatar_url: dev.avatar_url };
  for (const p of others ?? []) people[p.id] = { name: p.full_name, avatar_url: p.avatar_url };

  const files = list
    .filter((m) => m.attachment_path)
    .map((m) => ({ path: m.attachment_path!, created_at: m.created_at, mine: m.sender_id === me.id }))
    .reverse();

  const unread = list.filter((m) => m.sender_id !== me.id && !m.read_at).length;

  return (
    <Shell me={me}>
      <Online id={me.id} />
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-sub">{client?.company_name ?? "Your business"}</p>
          <h1 className="mt-1 font-display text-[40px] leading-none font-black tracking-[-0.045em] sm:text-[56px]">
            Hi {me.full_name?.split(" ")[0] ?? "there"}
            <span className="text-pink">.</span>
          </h1>
        </div>
        <OpenChatButton className={pillSolid}>{unread ? `Read ${unread} new ${unread === 1 ? "reply" : "replies"}` : "Chat with us"} →</OpenChatButton>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        <DevCard dev={dev} />

        <section className="border-t-2 border-ink pt-4" aria-labelledby="status-title">
          <h2 id="status-title" className="text-[12px] font-semibold tracking-[0.12em] text-sub uppercase">
            Project status
          </h2>
          <ol className="mt-4 flex gap-1.5" aria-label="Stages">
            {STAGES.map((s) => (
              <li key={s} className="min-w-0 flex-1">
                <span className="block h-1.5 bg-line" />
                <span className="mt-2 block truncate text-[11.5px] font-semibold text-sub">{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[13px] text-sub">Your developer will update this as the work moves.</p>
        </section>

        <FilesList files={files} />
      </div>

      <section className="mt-14 border-t border-line pt-6 pb-24 text-[14px] text-sub" aria-label="How we keep in touch">
        <p>
          <b className="font-semibold text-ink">Chat</b> for anything: your project, changes, payments or help. It lives here, in the bubble.{" "}
          <b className="font-semibold text-ink">Email</b> is only for reminders, invoices, receipts and the odd offer.
        </p>
      </section>

      <ChatBubble
        clientId={me.id}
        me={{ id: me.id, role: me.role }}
        other={{ id: dev?.id ?? null, name: dev?.full_name ?? "Tessy team", subtitle: dev ? "Your developer · Tessy" : "Tessy support", avatar_url: dev?.avatar_url ?? null }}
        people={people}
        initial={list}
        initialUnread={unread}
        startOpen={chat === "1"}
      />
    </Shell>
  );
}
