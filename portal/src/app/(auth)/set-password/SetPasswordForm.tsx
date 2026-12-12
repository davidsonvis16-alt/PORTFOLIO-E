"use client";

import { useActionState } from "react";
import { Field, Notice, Submit } from "@/components/ui";
import type { FormState } from "@/lib/schemas";
import { setPassword } from "../actions";

export function SetPasswordForm({ name }: { name: string | null }) {
  const [state, action] = useActionState<FormState, FormData>(setPassword, {});
  return (
    <div>
      <h1 className="font-display text-[44px] leading-none font-black tracking-[-0.04em]">
        Choose a password<span className="text-pink">.</span>
      </h1>
      <p className="mt-3 text-[15px] text-sub">{name ? `Welcome, ${name.split(" ")[0]}. ` : ""}You’ll use it to log in from now on.</p>
      {state.error && (
        <div className="mt-6">
          <Notice tone="error">{state.error}</Notice>
        </div>
      )}
      <form action={action} className="mt-8 space-y-6" noValidate>
        <Field label="New password" name="password" type="password" autoComplete="new-password" required minLength={8} error={state.fields?.password} />
        <Field label="Same again" name="confirm" type="password" autoComplete="new-password" required error={state.fields?.confirm} />
        <Submit>Save and continue →</Submit>
      </form>
    </div>
  );
}
