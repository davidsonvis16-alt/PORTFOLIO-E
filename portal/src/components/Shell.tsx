import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/app/(auth)/actions";
import type { Profile } from "@/lib/database.types";

const NAV: Record<Profile["role"], { href: string; label: string }[]> = {
  client: [{ href: "/dashboard", label: "Your project" }],
  developer: [{ href: "/inbox", label: "Inbox" }],
  admin: [
    { href: "/admin", label: "Clients" },
    { href: "/inbox", label: "Inbox" },
  ],
};

export function Shell({ me, children, wide = false }: { me: Profile; children: ReactNode; wide?: boolean }) {
  return (
    <div className={`flex flex-col ${wide ? "h-svh overflow-hidden" : "min-h-svh"}`}>
      <header className="sticky top-0 z-20 shrink-0 border-b border-line bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-2 px-3 sm:gap-6 sm:px-6">
          <Link href="/" aria-label="Tessy — home" className="shrink-0">
            <Image src="/logo.svg" alt="Tessy" width={110} height={55} priority className="-my-2 h-[42px] w-auto sm:h-[52px]" />
          </Link>
          <nav className="flex min-w-0 gap-0.5 sm:gap-1" aria-label="Main">
            {NAV[me.role].map((n) => (
              <Link key={n.href} href={n.href} className="shrink-0 rounded-full px-2.5 py-2 text-[13px] font-semibold text-sub hover:bg-soft hover:text-ink sm:px-3.5 sm:text-[14px]">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-3">
            <span className="hidden text-[13px] text-sub sm:inline">{me.full_name}</span>
            <form action={signOut}>
              <button type="submit" className="rounded-full border border-line px-3 py-2 text-[12.5px] font-semibold hover:border-ink sm:px-3.5 sm:text-[13px]">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className={`mx-auto w-full max-w-[1200px] flex-1 ${wide ? "min-h-0 lg:border-x lg:border-line" : "px-4 py-6 sm:px-6 sm:py-10"}`}>{children}</main>
    </div>
  );
}
