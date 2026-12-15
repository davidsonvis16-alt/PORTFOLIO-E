"use client";

import { useEffect, useState } from "react";
import { acquireChannel } from "@/lib/realtime";
import { supabaseBrowser } from "@/lib/supabase/client";

// Everyone announces themselves on their own "online:<id>" channel while the
// portal is open; anyone who needs to know watches that channel. Both go
// through acquireChannel, so pages and components can share them safely.
export function useAnnounceOnline(myId: string) {
  useEffect(() => {
    const shared = acquireChannel(
      `online:${myId}`,
      (channel) =>
        channel.subscribe((status) => {
          if (status === "SUBSCRIBED") void channel.track({ at: Date.now() });
        }),
      { config: { presence: { key: myId } } },
    );

    // last_seen_at lets the server skip email alerts for people who are here.
    const supabase = supabaseBrowser();
    const beat = () => {
      if (document.visibilityState === "visible") void supabase.from("profiles").update({ last_seen_at: new Date().toISOString() }).eq("id", myId);
    };
    beat();
    const t = window.setInterval(beat, 45_000);
    document.addEventListener("visibilitychange", beat);
    return () => {
      window.clearInterval(t);
      document.removeEventListener("visibilitychange", beat);
      shared.release();
    };
  }, [myId]);
}

const isHere = (state: Record<string, unknown>, id: string) => Object.keys(state).includes(id);

export function useIsOnline(userId: string | null) {
  const [online, setOnline] = useState(false);
  useEffect(() => {
    if (!userId) return;
    const shared = acquireChannel(
      `online:${userId}`,
      (channel, emit) => {
        const sync = () => emit("online", isHere(channel.presenceState(), userId));
        channel.on("presence", { event: "sync" }, sync).on("presence", { event: "join" }, sync).on("presence", { event: "leave" }, sync).subscribe();
      },
      { config: { presence: { key: `watch-${crypto.randomUUID()}` } } },
    );
    const off = shared.on("online", (v) => setOnline(Boolean(v)));
    // A shared channel may already know.
    queueMicrotask(() => setOnline(isHere(shared.channel.presenceState(), userId)));
    return () => {
      off();
      shared.release();
    };
  }, [userId]);
  return userId ? online : false;
}
