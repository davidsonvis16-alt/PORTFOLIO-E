"use client";

import type { RealtimeChannel } from "@supabase/supabase-js";
import { supabaseBrowser } from "@/lib/supabase/client";

/* Supabase gives back the existing channel when a name is reused, and
   adding listeners to (or subscribing) a channel that already joined throws.
   That happens whenever two components want the same channel, or a page
   remounts while the old copy is still closing. So named channels
   (presence, typing) are opened once here and shared; each user listens
   through on(). A channel nobody uses lingers a minute before it closes, so
   moving between pages reuses it instead of racing its shutdown. */

type Handler = (payload: unknown) => void;
type Entry = { channel: RealtimeChannel; users: number; timer?: ReturnType<typeof setTimeout>; handlers: Map<string, Set<Handler>> };

const entries = new Map<string, Entry>();
const LINGER_MS = 60_000;

export type Shared = {
  channel: RealtimeChannel;
  on: (event: string, handler: Handler) => () => void;
  release: () => void;
};

/** `setup` runs once per name: add bindings, forward them with emit(), then subscribe. */
export function acquireChannel(
  topic: string,
  setup: (channel: RealtimeChannel, emit: (event: string, payload: unknown) => void) => void,
  opts?: Parameters<ReturnType<typeof supabaseBrowser>["channel"]>[1],
): Shared {
  let entry = entries.get(topic);
  if (!entry) {
    const channel = supabaseBrowser().channel(topic, opts);
    const handlers = new Map<string, Set<Handler>>();
    entry = { channel, users: 0, handlers };
    entries.set(topic, entry);
    setup(channel, (event, payload) => handlers.get(event)?.forEach((h) => h(payload)));
  }
  const e = entry;
  clearTimeout(e.timer);
  e.users++;
  let released = false;
  return {
    channel: e.channel,
    on(event, handler) {
      const set = e.handlers.get(event) ?? new Set<Handler>();
      e.handlers.set(event, set);
      set.add(handler);
      return () => void set.delete(handler);
    },
    release() {
      if (released) return;
      released = true;
      e.users--;
      if (e.users > 0) return;
      e.timer = setTimeout(() => {
        entries.delete(topic);
        void supabaseBrowser().removeChannel(e.channel);
      }, LINGER_MS);
    },
  };
}

/** A channel only this component uses (database changes): a unique name, so it never collides. */
export function privateTopic(name: string) {
  return `${name}:${crypto.randomUUID()}`;
}
