"use client";

import { Avatar } from "@/components/Avatar";
import { useIsOnline } from "@/components/chat/presence";

export function DevCard({ dev }: { dev: { id: string; full_name: string | null; avatar_url: string | null } | null }) {
  const online = useIsOnline(dev?.id ?? null);
  if (!dev)
    return (
      <section className="border-t-2 border-ink pt-4" aria-labelledby="dev-title">
        <h2 id="dev-title" className="text-[12px] font-semibold tracking-[0.12em] text-sub uppercase">
          Your developer
        </h2>
        <p className="mt-3 font-display text-[22px] font-extrabold tracking-[-0.03em]">Being assigned</p>
        <p className="mt-1 text-[14px] text-sub">We’ll pair you with a developer shortly. You can write to the team below already.</p>
      </section>
    );
  return (
    <section className="border-t-2 border-ink pt-4" aria-labelledby="dev-title">
      <h2 id="dev-title" className="text-[12px] font-semibold tracking-[0.12em] text-sub uppercase">
        Your developer
      </h2>
      <div className="mt-4 flex items-center gap-4">
        <Avatar name={dev.full_name} url={dev.avatar_url} size={72} online={online} />
        <div className="min-w-0">
          <p className="truncate font-display text-[24px] leading-tight font-extrabold tracking-[-0.03em]">{dev.full_name ?? "Your developer"}</p>
          <p className="text-[14px] text-sub">Developer, Tessy</p>
          <p className={`mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold ${online ? "text-online" : "text-sub"}`}>
            <span className={`h-2 w-2 rounded-full ${online ? "bg-online" : "bg-faint"}`} aria-hidden="true" />
            {online ? "Online now" : "Away — replies by email too"}
          </p>
        </div>
      </div>
    </section>
  );
}
