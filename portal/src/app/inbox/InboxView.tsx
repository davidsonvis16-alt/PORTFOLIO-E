"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/Avatar";
import { Chat, type Person } from "@/components/chat/Chat";
import type { Message, Role } from "@/lib/database.types";
import { shortWhen } from "@/lib/format";
import { privateTopic } from "@/lib/realtime";
import { supabaseBrowser } from "@/lib/supabase/client";

export type Row = {
  id: string;
  name: string | null;
  company: string | null;
  avatar_url: string | null;
  last: { body: string; attachment: boolean; at: string; fromClient: boolean } | null;
  unread: number;
};

type Props = {
  me: { id: string; role: Role };
  rows: Row[];
  selected: { id: string; messages: Message[]; people: Record<string, Person> } | null;
};

export function InboxView({ me, rows: initialRows, selected }: Props) {
  const router = useRouter();
  const [rows, setRows] = useState(initialRows);
  const [q, setQ] = useState("");
  const selectedId = selected?.id ?? null;

  // New data from the server (navigation, refresh) replaces the list;
  // opening a chat clears its count. Adjusted during render, not in effects.
  const [seen, setSeen] = useState({ rows: initialRows, selectedId });
  if (seen.rows !== initialRows || seen.selectedId !== selectedId) {
    setSeen({ rows: initialRows, selectedId });
    const base = seen.rows !== initialRows ? initialRows : rows;
    setRows(selectedId ? base.map((r) => (r.id === selectedId ? { ...r, unread: 0 } : r)) : base);
  }

  // Keep the list fresh: new messages move a client to the top.
  useEffect(() => {
    const supabase = supabaseBrowser();
    const channel = supabase
      .channel(privateTopic(`inbox:${me.id}`))
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, (payload) => {
        const m = payload.new as Message;
        setRows((list) => {
          const i = list.findIndex((r) => r.id === m.client_id);
          if (i === -1) return list;
          const fromClient = m.sender_id === m.client_id;
          const row: Row = {
            ...list[i],
            last: { body: m.body, attachment: Boolean(m.attachment_path), at: m.created_at, fromClient },
            unread: fromClient && m.client_id !== selectedId ? list[i].unread + 1 : list[i].unread,
          };
          return [row, ...list.filter((_, j) => j !== i)];
        });
      })
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [me.id, selectedId]);

  const shown = rows.filter((r) => !q || `${r.name ?? ""} ${r.company ?? ""}`.toLowerCase().includes(q.toLowerCase()));
  const current = rows.find((r) => r.id === selectedId);

  return (
    <div className="grid h-full lg:grid-cols-[360px_minmax(0,1fr)]">
      <aside className={`flex min-h-0 flex-col border-r border-line ${selectedId ? "hidden lg:flex" : "flex"}`} aria-label="Clients">
        <div className="border-b border-line px-4 pt-5 pb-3">
          <h1 className="font-display text-[30px] leading-none font-black tracking-[-0.04em]">
            Inbox<span className="text-pink">.</span>
          </h1>
          <label className="mt-4 block">
            <span className="sr-only">Search clients</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search clients"
              className="h-10 w-full rounded-full bg-soft px-4 text-[14px] outline-none placeholder:text-faint focus:bg-white focus:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
            />
          </label>
        </div>
        <ul className="scroll-thin min-h-0 flex-1 overflow-y-auto">
          {shown.length === 0 && <li className="px-4 py-8 text-[14px] text-sub">{rows.length ? "No match." : "No clients assigned to you yet."}</li>}
          {shown.map((r) => {
            const active = r.id === selectedId;
            return (
              <li key={r.id}>
                <Link
                  href={`/inbox?c=${r.id}`}
                  scroll={false}
                  aria-current={active ? "true" : undefined}
                  className={`flex items-center gap-3 border-b border-line px-4 py-3.5 ${active ? "bg-soft" : "hover:bg-soft/60"}`}
                >
                  <Avatar name={r.name} url={r.avatar_url} size={46} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[15px] font-bold">{r.company || r.name || "Client"}</span>
                      {r.last && <span className={`shrink-0 font-mono text-[11px] ${r.unread ? "text-pink" : "text-faint"}`}>{shortWhen(r.last.at)}</span>}
                    </span>
                    <span className="mt-0.5 flex items-center justify-between gap-2">
                      <span className={`truncate text-[13.5px] ${r.unread ? "font-semibold text-ink" : "text-sub"}`}>
                        {r.last ? `${r.last.fromClient ? "" : "You: "}${r.last.attachment && !r.last.body ? "Sent a file" : r.last.body}` : r.name}
                      </span>
                      {r.unread > 0 && (
                        <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-pink px-1.5 font-mono text-[11px] font-medium text-white" aria-label={`${r.unread} unread`}>
                          {r.unread}
                        </span>
                      )}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      {selected && current ? (
        <Chat
          key={selected.id}
          clientId={selected.id}
          me={me}
          other={{ id: selected.id, name: current.company || current.name || "Client", subtitle: current.name ?? "Client", avatar_url: current.avatar_url }}
          people={selected.people}
          initial={selected.messages}
          onBack={() => router.push("/inbox")}
          className="min-h-0"
        />
      ) : (
        <div className="hidden place-items-center bg-soft/60 lg:grid">
          <p className="text-[15px] text-sub">Pick a client to open their chat.</p>
        </div>
      )}
    </div>
  );
}
