"use client";

import { useEffect, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

// Everyone announces themselves on their own "online:<id>" channel while the
// portal is open; anyone who needs to know watches that channel.
export function useAnnounceOnline(myId: string) {
  useEffect(() => {
    const supabase = supabaseBrowser();
    const channel = supabase.channel(`online:${myId}`, { config: { presence: { key: myId } } });
    channel.subscribe((status) => {
      if (status === "SUBSCRIBED") void channel.track({ at: Date.now() });
    });

    // last_seen_at lets the server skip email alerts for people who are here.
    const beat = () => {
      if (document.visibilityState === "visible") void supabase.from("profiles").update({ last_seen_at: new Date().toISOString() }).eq("id", myId);
    };
    beat();
    const t = window.setInterval(beat, 45_000);
    document.addEventListener("visibilitychange", beat);
    return () => {
      window.clearInterval(t);
      document.removeEventListener("visibilitychange", beat);
      void supabase.removeChannel(channel);
    };
  }, [myId]);
}

export function useIsOnline(userId: string | null) {
  const [online, setOnline] = useState(false);
  useEffect(() => {
    if (!userId) return;
    const supabase = supabaseBrowser();
    const channel = supabase.channel(`online:${userId}`, { config: { presence: { key: `watch-${crypto.randomUUID()}` } } });
    const sync = () => setOnline(Object.keys(channel.presenceState()).includes(userId));
    channel.on("presence", { event: "sync" }, sync).on("presence", { event: "join" }, sync).on("presence", { event: "leave" }, sync).subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [userId]);
  return userId ? online : false;
}
