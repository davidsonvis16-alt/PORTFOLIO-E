"use client";

import { useCallback, useEffect, useState, type ComponentProps } from "react";
import { Chat } from "./Chat";

/* The client's chat as a bubble in the corner, like a help desk line: it is
   their project chat and Tessy's customer service in one. Closed, it shows
   how many replies are waiting; open, it is a panel on a computer and the
   whole screen on a phone. Anything can open it with openChat(). */

const OPEN_EVENT = "tessy:open-chat";
export const openChat = () => window.dispatchEvent(new Event(OPEN_EVENT));

type Props = Omit<ComponentProps<typeof Chat>, "active" | "onClose" | "onIncoming" | "onBack" | "className"> & {
  initialUnread: number;
  startOpen?: boolean;
};

export function ChatBubble({ initialUnread, startOpen = false, ...chat }: Props) {
  const [open, setOpen] = useState(startOpen);
  const [unread, setUnread] = useState(startOpen ? 0 : initialUnread);

  const show = useCallback(() => {
    setOpen(true);
    setUnread(0);
  }, []);

  useEffect(() => {
    window.addEventListener(OPEN_EVENT, show);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, show);
      window.removeEventListener("keydown", onKey);
    };
  }, [show]);

  // A phone shows the chat full screen: the page behind stays still.
  useEffect(() => {
    if (!open || window.matchMedia("(min-width: 640px)").matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const onIncoming = useCallback(() => {
    if (!open || document.visibilityState !== "visible") setUnread((n) => n + 1);
  }, [open]);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-white sm:inset-auto sm:right-6 sm:bottom-[104px] sm:h-[min(640px,calc(100svh-136px))] sm:w-[400px] sm:border sm:border-line sm:shadow-[0_18px_50px_-12px_rgba(0,0,0,0.28)] ${
          open ? "" : "hidden"
        }`}
        role="dialog"
        aria-modal="false"
        aria-label="Chat with Tessy"
      >
        <Chat {...chat} active={open} onClose={() => setOpen(false)} onIncoming={onIncoming} className="h-full" />
      </div>

      <div className={`fixed right-4 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 items-center gap-3 sm:right-6 sm:bottom-6 ${open ? "hidden sm:flex" : "flex"}`}>
        {!open && (
          <button
            type="button"
            onClick={show}
            className="hidden rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold shadow-[0_4px_18px_-4px_rgba(0,0,0,0.25)] hover:text-pink sm:block"
          >
            {unread ? `${unread} new ${unread === 1 ? "reply" : "replies"}` : "Chat with us"}
          </button>
        )}
        <button
          type="button"
          onClick={() => (open ? setOpen(false) : show())}
          aria-expanded={open}
          aria-label={open ? "Close chat" : unread ? `Open chat, ${unread} unread` : "Open chat"}
          className="relative grid h-[60px] w-[60px] place-items-center rounded-full bg-ink text-white shadow-[0_8px_24px_-6px_rgba(0,0,0,0.45)] transition-colors hover:bg-pink"
        >
          {open ? (
            <svg viewBox="0 0 20 20" className="h-6 w-6" aria-hidden="true">
              <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
              <path d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v9a2.5 2.5 0 01-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V17A2.5 2.5 0 014 14.5v-9z" fill="currentColor" />
            </svg>
          )}
          {!open && unread > 0 && (
            <span className="absolute -top-1 -right-1 grid h-6 min-w-6 place-items-center rounded-full bg-pink px-1.5 font-mono text-[12px] font-medium text-white ring-2 ring-white">{unread > 99 ? "99+" : unread}</span>
          )}
        </button>
      </div>
    </>
  );
}

export function OpenChatButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={openChat} className={className}>
      {children}
    </button>
  );
}
