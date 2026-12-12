"use client";

import { useEffect, useState } from "react";
import { fileName, isImage } from "@/lib/format";
import { supabaseBrowser } from "@/lib/supabase/client";

const TTL = 60; // seconds: links are short-lived and fetched again on demand

async function signedUrl(path: string) {
  const { data } = await supabaseBrowser().storage.from("chat-files").createSignedUrl(path, TTL);
  return data?.signedUrl ?? null;
}

// Opens a fresh signed URL each time, so an old link is never reused.
async function open(path: string) {
  const w = window.open("", "_blank");
  if (w) w.opener = null;
  const url = await signedUrl(path);
  if (url && w) w.location.href = url;
  else w?.close();
}

export function Attachment({ path, mine }: { path: string; mine: boolean }) {
  const image = isImage(path);
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!image) return;
    let live = true;
    signedUrl(path).then((u) => {
      if (!live) return;
      if (u) setSrc(u);
      else setFailed(true);
    });
    return () => {
      live = false;
    };
  }, [image, path]);

  if (image && !failed)
    return (
      <button type="button" onClick={() => open(path)} className="block overflow-hidden rounded-[14px]" aria-label={`Open image ${fileName(path)}`}>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- signed Storage URL, expires in a minute
          <img src={src} alt={fileName(path)} className="max-h-72 w-auto max-w-full object-cover" onError={() => setFailed(true)} />
        ) : (
          <span className={`block h-40 w-56 animate-pulse ${mine ? "bg-white/15" : "bg-black/5"}`} />
        )}
      </button>
    );

  return (
    <button
      type="button"
      onClick={() => open(path)}
      className={`flex w-full min-w-52 items-center gap-3 rounded-[12px] px-3 py-2.5 text-left ${mine ? "bg-white/10 hover:bg-white/15" : "bg-white hover:bg-white/70"}`}
    >
      <span className={`grid h-10 w-9 shrink-0 place-items-center font-mono text-[10px] font-medium ${mine ? "bg-pink text-white" : "bg-ink text-white"}`}>
        {path.toLowerCase().endsWith(".pdf") ? "PDF" : "FILE"}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[14px] font-semibold">{fileName(path)}</span>
        <span className={`block text-[12px] ${mine ? "text-white/60" : "text-sub"}`}>Tap to open</span>
      </span>
    </button>
  );
}
