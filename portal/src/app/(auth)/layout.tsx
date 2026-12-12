import Image from "next/image";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col px-5 py-6 sm:px-10">
      <a href="https://tessy.co.ke" aria-label="Tessy — main site" className="self-start">
        <Image src="/logo.svg" alt="Tessy" width={140} height={70} priority className="-ml-2 h-16 w-auto" />
      </a>
      <main className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">{children}</main>
      <p className="text-center text-[12px] text-faint">Tessy · Websites, apps and ads · All over Kenya</p>
    </div>
  );
}
