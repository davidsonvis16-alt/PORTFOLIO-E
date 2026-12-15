"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Avatar } from "@/components/Avatar";
import type { Message, Role } from "@/lib/database.types";
import { dayKey, dayLabel, time } from "@/lib/format";
import { ATTACHMENT_TYPES, MAX_ATTACHMENT_BYTES, messageSchema } from "@/lib/schemas";
import { acquireChannel, privateTopic, type Shared } from "@/lib/realtime";
import { supabaseBrowser } from "@/lib/supabase/client";
import { Attachment } from "./Attachment";
import { useIsOnline } from "./presence";

export type Person = { name: string | null; avatar_url: string | null };

type Props = {
  clientId: string;
  me: { id: string; role: Role };
  /** Who this chat is with, for the header. */
  other: { id: string | null; name: string; subtitle: string; avatar_url: string | null };
  /** Names for everyone who may have written here. */
  people: Record<string, Person>;
  initial: Message[];
  /** Shown on phones to go back to the client list. */
  onBack?: () => void;
  /** Bubble chat: a close button in the header. */
  onClose?: () => void;
  /** False while the bubble is closed: nothing is marked read. */
  active?: boolean;
  /** A new message from the other side arrived. */
  onIncoming?: () => void;
  className?: string;
};

type Pending = Message & { pending?: boolean; failed?: boolean };

const TYPING_MS = 3500;

function safeFileName(name: string) {
  return name.normalize("NFKD").replace(/[^\w.-]+/g, "-").replace(/-+/g, "-").slice(-80) || "file";
}

function Ticks({ read, pending }: { read: boolean; pending?: boolean }) {
  if (pending)
    return (
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-label="Sending" role="img">
        <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 4.5V8l2.2 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 20 12" className={`h-3 w-[18px] ${read ? "text-pink" : ""}`} aria-label={read ? "Read" : "Sent"} role="img">
      <path d="M1 6.5l3.5 3.5L11 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {read && <path d="M7.5 9l1 1L15 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
}

export function Chat({ clientId, me, other, people, initial, onBack, onClose, active = true, onIncoming, className = "" }: Props) {
  const supabase = supabaseBrowser();
  const [messages, setMessages] = useState<Pending[]>(initial);
  // Messages already there when the chat opened sit still; only new ones
  // from the other side slide in. Your own appear in place, no animation.
  const [initialIds] = useState(() => new Set(initial.map((m) => m.id)));
  const [draft, setDraft] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [typing, setTyping] = useState<string | null>(null);
  const online = useIsOnline(other.id);

  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const stick = useRef(true);
  const typingRef = useRef<Shared | null>(null);
  const lastTypingSent = useRef(0);
  const typingTimer = useRef<number | undefined>(undefined);

  const iAmClient = me.id === clientId;
  const activeRef = useRef(active);
  const incomingRef = useRef(onIncoming);
  useEffect(() => {
    incomingRef.current = onIncoming;
  }, [onIncoming]);

  // Mark the other side's messages read while this chat is open and visible.
  const markRead = useCallback(async () => {
    if (!activeRef.current || document.visibilityState !== "visible") return;
    const now = new Date().toISOString();
    const q = supabase.from("messages").update({ read_at: now }).eq("client_id", clientId).is("read_at", null);
    // The UPDATE comes back over realtime and updates the list.
    await (iAmClient ? q.neq("sender_id", clientId) : q.eq("sender_id", clientId));
  }, [supabase, clientId, iAmClient]);

  // Live messages and read receipts on a channel of its own; typing on a
  // shared, named channel both sides join.
  useEffect(() => {
    const channel = supabase
      .channel(privateTopic(`chat-db:${clientId}`))
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `client_id=eq.${clientId}` }, (payload) => {
        const m = payload.new as Message;
        setMessages((list) => (list.some((x) => x.id === m.id) ? list.map((x) => (x.id === m.id ? m : x)) : [...list, m]));
        if (m.sender_id !== me.id) {
          setTyping(null);
          incomingRef.current?.();
          void markRead();
        }
      })
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "messages", filter: `client_id=eq.${clientId}` }, (payload) => {
        const m = payload.new as Message;
        setMessages((list) => list.map((x) => (x.id === m.id ? { ...x, read_at: m.read_at } : x)));
      })
      .subscribe();

    const typingChannel = acquireChannel(`typing:${clientId}`, (ch, emit) => {
      ch.on("broadcast", { event: "typing" }, ({ payload }) => emit("typing", payload)).subscribe();
    });
    typingRef.current = typingChannel;
    const offTyping = typingChannel.on("typing", (payload) => {
      const p = payload as { id?: string; name?: string };
      if (!p.id || p.id === me.id) return;
      setTyping(p.name ?? "Typing");
      window.clearTimeout(typingTimer.current);
      typingTimer.current = window.setTimeout(() => setTyping(null), TYPING_MS);
    });

    void markRead();
    const onVisible = () => void markRead();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.clearTimeout(typingTimer.current);
      offTyping();
      typingChannel.release();
      typingRef.current = null;
      void supabase.removeChannel(channel);
    };
  }, [supabase, clientId, me.id, markRead]);

  // Opening the bubble: jump to the latest message and mark it all read.
  useLayoutEffect(() => {
    activeRef.current = active;
    if (!active) return;
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
    stick.current = true;
    void markRead();
    if (window.matchMedia("(pointer: fine)").matches) input.current?.focus();
  }, [active, markRead]);

  // Stay at the bottom unless the reader scrolled up.
  useLayoutEffect(() => {
    const el = scroller.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const onScroll = () => {
    const el = scroller.current;
    if (el) stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  };

  // The input grows with the text, up to about six lines.
  useLayoutEffect(() => {
    const el = input.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
  }, [draft]);

  const announceTyping = () => {
    const now = Date.now();
    if (now - lastTypingSent.current < 2000) return;
    lastTypingSent.current = now;
    void typingRef.current?.channel.send({ type: "broadcast", event: "typing", payload: { id: me.id, name: people[me.id]?.name ?? "" } });
  };

  const pickFile = (f: File | undefined) => {
    setError(null);
    if (!f) return;
    if (!(ATTACHMENT_TYPES as readonly string[]).includes(f.type)) return setError("Send images (JPG, PNG, WebP, GIF) or PDFs.");
    if (f.size > MAX_ATTACHMENT_BYTES) return setError("That file is over 10 MB.");
    setFile(f);
  };

  const send = async () => {
    setError(null);
    const body = draft.trim();
    if (!body && !file) return;
    const id = crypto.randomUUID();
    let attachment_path: string | null = null;
    const optimistic: Pending = { id, client_id: clientId, sender_id: me.id, body, attachment_path: null, read_at: null, created_at: new Date().toISOString(), pending: true };
    stick.current = true;
    setMessages((list) => [...list, optimistic]);
    setDraft("");
    const sending = file;
    setFile(null);
    if (fileInput.current) fileInput.current.value = "";

    try {
      if (sending) {
        const path = `${clientId}/${crypto.randomUUID()}-${safeFileName(sending.name)}`;
        const up = await supabase.storage.from("chat-files").upload(path, sending, { contentType: sending.type, upsert: false });
        if (up.error) throw new Error("The file didn't upload. Try again.");
        attachment_path = path;
      }
      const parsed = messageSchema.safeParse({ body, attachment_path });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Can't send that.");
      const { data, error: e } = await supabase
        .from("messages")
        .insert({ id, client_id: clientId, sender_id: me.id, body: parsed.data.body, attachment_path: parsed.data.attachment_path })
        .select()
        .single();
      if (e || !data) throw new Error("Not sent. Check your connection and try again.");
      setMessages((list) => list.map((m) => (m.id === id ? data : m)));
      // Email the other side if they're away (grouped on the server).
      void fetch("/api/notify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ client_id: clientId }) }).catch(() => {});
    } catch (err) {
      setMessages((list) => list.map((m) => (m.id === id ? { ...m, pending: false, failed: true } : m)));
      setError(err instanceof Error ? err.message : "Not sent.");
      setDraft((d) => d || body);
    }
    input.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && window.matchMedia("(pointer: fine)").matches) {
      e.preventDefault();
      void send();
    }
  };

  const days = useMemo(() => {
    const out: { key: string; label: string; items: Pending[] }[] = [];
    for (const m of messages) {
      const k = dayKey(m.created_at);
      const last = out[out.length - 1];
      if (last?.key === k) last.items.push(m);
      else out.push({ key: k, label: dayLabel(m.created_at), items: [m] });
    }
    return out;
  }, [messages]);

  const senderName = (id: string) => people[id]?.name ?? "Tessy team";

  return (
    <section className={`flex min-h-0 flex-col bg-white ${className}`} aria-label={`Chat with ${other.name}`}>
      {/* Header */}
      <header className="flex items-center gap-3 border-b border-line px-4 py-3">
        {onBack && (
          <button type="button" onClick={onBack} className="-ml-1 grid h-9 w-9 place-items-center rounded-full hover:bg-soft lg:hidden" aria-label="Back to clients">
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
              <path d="M12.5 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}
        <Avatar name={other.name} url={other.avatar_url} size={40} online={other.id ? online : undefined} />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-bold">{other.name}</p>
          <p className="truncate text-[12.5px] text-sub" aria-live="polite">
            {typing ? <span className="text-pink">typing…</span> : other.id ? (online ? "Online" : other.subtitle) : other.subtitle}
          </p>
        </div>
        {onClose && (
          <button type="button" onClick={onClose} className="-mr-1 ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-soft" aria-label="Close chat">
            <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </header>

      {/* Messages */}
      <div ref={scroller} onScroll={onScroll} className="scroll-thin min-h-0 flex-1 overflow-y-auto bg-soft/60 px-3 py-4 sm:px-6" role="log" aria-live="polite" aria-relevant="additions">
        {messages.length === 0 && (
          <div className="mx-auto mt-10 max-w-xs text-center">
            <p className="font-display text-[22px] font-extrabold tracking-[-0.03em]">Say hello.</p>
            <p className="mt-2 text-[14px] text-sub">{iAmClient ? "Questions, changes, files or help with anything. We answer right here." : "Questions, changes, files — everything about the project goes here."}</p>
          </div>
        )}
        {days.map((d) => (
          <Fragment key={d.key}>
            <div className="sticky top-1 z-10 my-3 flex justify-center">
              <span className="rounded-full bg-white px-3 py-1 font-mono text-[11px] text-sub shadow-[0_1px_2px_rgba(0,0,0,0.08)]">{d.label}</span>
            </div>
            {d.items.map((m, i) => {
              const mine = m.sender_id === me.id;
              const prev = d.items[i - 1];
              const grouped = prev && prev.sender_id === m.sender_id && new Date(m.created_at).getTime() - new Date(prev.created_at).getTime() < 5 * 60_000;
              const showName = !mine && !grouped && m.sender_id !== other.id;
              return (
                <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"} ${grouped ? "mt-0.5" : "mt-2.5"} ${!mine && !initialIds.has(m.id) ? "rise" : ""}`}>
                  <div
                    className={`relative max-w-[82%] px-3 pt-2 pb-1.5 text-[15px] leading-[1.4] shadow-[0_1px_1px_rgba(0,0,0,0.06)] sm:max-w-[70%] ${
                      mine ? "rounded-[18px] rounded-br-[6px] bg-ink text-white" : "rounded-[18px] rounded-bl-[6px] bg-white text-ink"
                    } ${m.failed ? "opacity-60" : ""}`}
                  >
                    {showName && <p className="mb-0.5 text-[12px] font-bold text-pink">{senderName(m.sender_id)}</p>}
                    {m.attachment_path && (
                      <div className="mb-1.5">
                        <Attachment path={m.attachment_path} mine={mine} />
                      </div>
                    )}
                    {m.body && <p className="break-words whitespace-pre-wrap">{m.body}</p>}
                    <p className={`mt-0.5 flex items-center justify-end gap-1 font-mono text-[10.5px] ${mine ? "text-white/60" : "text-faint"}`}>
                      {m.failed ? <span className="text-[#ff9b8a]">Not sent</span> : time(m.created_at)}
                      {mine && !m.failed && <Ticks read={Boolean(m.read_at)} pending={m.pending} />}
                    </p>
                  </div>
                </div>
              );
            })}
          </Fragment>
        ))}
        {typing && (
          <div className="mt-2.5 flex justify-start" aria-hidden="true">
            <div className="flex gap-1 rounded-[18px] rounded-bl-[6px] bg-white px-4 py-3 shadow-[0_1px_1px_rgba(0,0,0,0.06)]">
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-sub" />
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-sub" />
              <span className="typing-dot h-1.5 w-1.5 rounded-full bg-sub" />
            </div>
          </div>
        )}
      </div>

      {/* Composer */}
      <form
        className="border-t border-line bg-white px-3 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] sm:px-4"
        onSubmit={(e) => {
          e.preventDefault();
          void send();
        }}
      >
        {error && (
          <p role="alert" className="mb-2 text-[13px] text-danger">
            {error}
          </p>
        )}
        {file && (
          <div className="mb-2 flex items-center gap-2 rounded-full bg-soft py-1.5 pr-1.5 pl-3 text-[13px]">
            <span className="font-mono text-[11px] text-sub">{file.type === "application/pdf" ? "PDF" : "IMG"}</span>
            <span className="min-w-0 flex-1 truncate font-semibold">{file.name}</span>
            <button
              type="button"
              onClick={() => {
                setFile(null);
                if (fileInput.current) fileInput.current.value = "";
              }}
              className="grid h-7 w-7 place-items-center rounded-full hover:bg-white"
              aria-label="Remove file"
            >
              ×
            </button>
          </div>
        )}
        <div className="flex items-end gap-2">
          <input ref={fileInput} type="file" accept={ATTACHMENT_TYPES.join(",")} className="sr-only" id={`file-${clientId}`} onChange={(e) => pickFile(e.target.files?.[0])} />
          <label htmlFor={`file-${clientId}`} className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-sub hover:bg-soft hover:text-ink" aria-label="Attach an image or PDF" title="Attach an image or PDF">
            <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true">
              <path d="M20 11.5l-7.8 7.8a5 5 0 01-7.1-7.1l8.5-8.5a3.3 3.3 0 014.7 4.7l-8.5 8.5a1.7 1.7 0 01-2.4-2.4l7.8-7.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </label>
          <label className="sr-only" htmlFor={`msg-${clientId}`}>
            Message
          </label>
          <textarea
            ref={input}
            id={`msg-${clientId}`}
            rows={1}
            value={draft}
            maxLength={4000}
            onChange={(e) => {
              setDraft(e.target.value);
              announceTyping();
            }}
            onKeyDown={onKeyDown}
            placeholder="Message"
            className="scroll-thin max-h-[168px] min-h-11 flex-1 resize-none rounded-[22px] bg-soft px-4 py-[11px] text-[15px] leading-[1.4] outline-none placeholder:text-faint focus:bg-white focus:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
          />
          <button
            type="submit"
            disabled={!draft.trim() && !file}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors hover:bg-pink disabled:bg-line disabled:text-faint"
            aria-label="Send"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
              <path d="M4 12l16-8-6 16-2.5-6.5L4 12z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </form>
    </section>
  );
}
