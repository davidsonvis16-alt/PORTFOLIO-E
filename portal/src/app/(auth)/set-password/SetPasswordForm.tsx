"use client";

import { useActionState, useState } from "react";
import { PasswordField } from "@/components/PasswordField";
import { Notice, Submit } from "@/components/ui";
import type { FormState } from "@/lib/schemas";
import { setPassword } from "../actions";

export function SetPasswordForm({ name }: { name: string | null }) {
  const [state, action] = useActionState<FormState, FormData>(setPassword, {});
  const [confirm, setConfirm] = useState("");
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
        <PasswordField label="New password" name="password" autoComplete="new-password" rules error={state.fields?.password} onGenerate={setConfirm} />
        <PasswordField label="Same again" name="confirm" autoComplete="new-password" value={confirm} onValue={setConfirm} error={state.fields?.confirm} />
        <Submit>Save and continue →</Submit>
      </form>
    </div>
  );
}
