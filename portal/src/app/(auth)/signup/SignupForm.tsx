"use client";

import Link from "next/link";
import { useActionState } from "react";
import { PasswordField } from "@/components/PasswordField";
import { Field, Notice, Submit } from "@/components/ui";
import type { FormState } from "@/lib/schemas";
import { signUp } from "../actions";

export function SignupForm() {
  const [state, action] = useActionState<FormState, FormData>(signUp, {});
  if (state.ok)
    return (
      <div>
        <h1 className="font-display text-[44px] leading-none font-black tracking-[-0.04em]">
          Check your email<span className="text-pink">.</span>
        </h1>
        <p className="mt-4 text-[15px] text-sub">{state.ok}</p>
      </div>
    );
  return (
    <div>
      <h1 className="font-display text-[44px] leading-none font-black tracking-[-0.04em]">
        Create your account<span className="text-pink">.</span>
      </h1>
      <p className="mt-3 text-[15px] text-sub">You’ll get one developer who handles everything for you.</p>
      {state.error && (
        <div className="mt-6">
          <Notice tone="error">{state.error}</Notice>
        </div>
      )}
      <form action={action} className="mt-8 space-y-6" noValidate>
        <Field label="Your name" name="full_name" autoComplete="name" required error={state.fields?.full_name} />
        <Field label="Business name" name="company_name" autoComplete="organization" required error={state.fields?.company_name} />
        <Field label="Email" name="email" type="email" autoComplete="email" required error={state.fields?.email} />
        <PasswordField label="Password" name="password" autoComplete="new-password" rules error={state.fields?.password} />
        <Submit>Create account →</Submit>
      </form>
      <p className="mt-10 text-[14px] text-sub">
        Already a client?{" "}
        <Link href="/login" className="font-semibold text-ink underline decoration-pink decoration-2 underline-offset-4">
          Log in
        </Link>
      </p>
    </div>
  );
}
