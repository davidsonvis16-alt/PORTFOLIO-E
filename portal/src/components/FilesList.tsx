"use client";

import { fileName, isImage, shortWhen } from "@/lib/format";
import { supabaseBrowser } from "@/lib/supabase/client";

export type SharedFile = { path: string; created_at: string; mine: boolean };

async function open(path: string) {
  const w = window.open("", "_blank");
  if (w) w.opener = null;
  const { data } = await supabaseBrowser().storage.from("chat-files").createSignedUrl(path, 60);
  if (data?.signedUrl && w) w.location.href = data.signedUrl;
  else w?.close();
}

export function FilesList({ files }: { files: SharedFile[] }) {
  return (
    <section className="border-t-2 border-ink pt-4" aria-labelledby="files-title">
      <h2 id="files-title" className="text-[12px] font-semibold tracking-[0.12em] text-sub uppercase">
        Shared files
      </h2>
      {files.length === 0 ? (
        <p className="mt-3 text-[14px] text-sub">Files you and your developer send in the chat show up here.</p>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {files.map((f) => (
            <li key={f.path}>
              <button type="button" onClick={() => open(f.path)} className="flex w-full items-center gap-3 py-3 text-left hover:text-pink">
                <span className="grid h-9 w-8 shrink-0 place-items-center bg-soft font-mono text-[10px] text-sub">{isImage(f.path) ? "IMG" : "PDF"}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold">{fileName(f.path)}</span>
                  <span className="block text-[12px] text-sub">
                    {f.mine ? "You" : "Tessy"} · {shortWhen(f.created_at)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
