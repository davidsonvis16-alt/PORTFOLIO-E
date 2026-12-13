"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { PasswordField } from "@/components/PasswordField";
import { Field, Notice, Submit, pillGhost } from "@/components/ui";
import type { FormState } from "@/lib/schemas";
import { sendMagicLink, signIn } from "../actions";

export function LoginForm({ linkError, profileError }: { linkError: boolean; profileError: string | null }) {
  const [mode, setMode] = useState<"password" | "link">("password");
  const [pw, pwAction] = useActionState<FormState, FormData>(signIn, {});
  const [ml, mlAction] = useActionState<FormState, FormData>(sendMagicLink, {});
  const state = mode === "password" ? pw : ml;

  return (
    <div>
      <h1 className="font-display text-[44px] leading-none font-black tracking-[-0.04em]">
        Log in<span className="text-pink">.</span>
      </h1>
      <p className="mt-3 text-[15px] text-sub">Your project and your developer, in one place.</p>

      <div className="mt-8 inline-flex rounded-full bg-soft p-1" role="tablist" aria-label="How to log in">
        {(["password", "link"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold ${mode === m ? "bg-white text-ink shadow-sm" : "text-sub"}`}
          >
            {m === "password" ? "Password" : "Email me a link"}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        {linkError && <Notice tone="error">That link has expired or was already used. Log in again.</Notice>}
        {profileError !== null && (
          <Notice tone="error">
            Your account isn’t set up yet.
            <span className="mt-1 block font-mono text-[11px] text-sub">{profileError}</span>
          </Notice>
        )}
        {state.error && <Notice tone="error">{state.error}</Notice>}
        {state.ok && <Notice>{state.ok}</Notice>}
      </div>

      {mode === "password" ? (
        <form action={pwAction} className="mt-6 space-y-6" noValidate>
          <Field label="Email" name="email" type="email" autoComplete="email" required error={pw.fields?.email} />
          <PasswordField label="Password" name="password" autoComplete="current-password" error={pw.fields?.password} />
          <Submit>Log in →</Submit>
        </form>
      ) : (
        <form action={mlAction} className="mt-6 space-y-6" noValidate>
          <Field label="Email" name="email" type="email" autoComplete="email" required error={ml.fields?.email} hint="We'll email you a one-tap sign-in link." />
          <Submit>Send the link →</Submit>
        </form>
      )}

      <p className="mt-10 text-[14px] text-sub">
        New client?{" "}
        <Link href="/signup" className={`${pillGhost} ml-2 h-9 px-4 text-[13px]`}>
          Create an account
        </Link>
      </p>
    </div>
  );
}
