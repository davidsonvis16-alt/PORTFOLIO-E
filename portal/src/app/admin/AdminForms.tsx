"use client";

import { useActionState } from "react";
import { Field, Notice, Submit, pillGhost } from "@/components/ui";
import type { FormState } from "@/lib/schemas";
import { emailClients, inviteDeveloper, reassign } from "./actions";

export function ReassignForm({ clientId, current, devs }: { clientId: string; current: string | null; devs: { id: string; name: string; count: number }[] }) {
  const [state, action] = useActionState<FormState, FormData>(reassign, {});
  return (
    <form action={action} className="flex items-center gap-2">
      <input type="hidden" name="client_id" value={clientId} />
      <label className="sr-only" htmlFor={`dev-${clientId}`}>
        Developer
      </label>
      <select
        id={`dev-${clientId}`}
        name="dev_id"
        defaultValue={current ?? ""}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="h-9 min-w-44 rounded-full border border-line bg-white px-3 text-[13.5px] font-semibold outline-none hover:border-ink focus:border-ink"
      >
        <option value="">Unassigned</option>
        {devs.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name} ({d.count})
          </option>
        ))}
      </select>
      <noscript>
        <button type="submit">Save</button>
      </noscript>
      <span className={`text-[12px] ${state.error ? "text-danger" : "text-online"}`} role="status">
        {state.error ?? state.ok ?? ""}
      </span>
    </form>
  );
}

export function InviteForm() {
  const [state, action] = useActionState<FormState, FormData>(inviteDeveloper, {});
  return (
    <form action={action} className="space-y-5" noValidate>
      {state.error && <Notice tone="error">{state.error}</Notice>}
      {state.ok && <Notice>{state.ok}</Notice>}
      <Field label="Name" name="full_name" required error={state.fields?.full_name} />
      <Field label="Email" name="email" type="email" required error={state.fields?.email} />
      <Submit>Send invite →</Submit>
    </form>
  );
}

export function PromoForm() {
  const [state, action] = useActionState<FormState, FormData>(emailClients, {});
  return (
    <form
      action={action}
      className="space-y-5"
      noValidate
      onSubmit={(e) => {
        const by = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
        if (by?.value !== "1" && !window.confirm("Send this email to every client?")) e.preventDefault();
      }}
    >
      {state.error && <Notice tone="error">{state.error}</Notice>}
      {state.ok && <Notice>{state.ok}</Notice>}
      <Field label="Subject" name="subject" required placeholder="20% off upkeep this December" error={state.fields?.subject} />
      <Field label="Heading" name="heading" required placeholder="December offer" error={state.fields?.heading} />
      <label htmlFor="message" className="block">
        <span className="block text-[13px] font-semibold text-ink">Message</span>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          aria-invalid={state.fields?.message ? true : undefined}
          className="mt-1.5 block w-full resize-y border-0 border-b-2 border-ink bg-transparent px-0 py-2.5 text-[16px] leading-[1.5] outline-none placeholder:text-faint focus:border-pink aria-invalid:border-danger"
          placeholder="We start with Hi and their first name for you."
        />
        {state.fields?.message && <span className="mt-1.5 block text-[13px] text-danger">{state.fields.message}</span>}
      </label>
      <div className="grid gap-5 sm:grid-cols-[2fr_3fr]">
        <Field label="Button (optional)" name="button_label" placeholder="See the offer" error={state.fields?.button_label} />
        <Field label="Button link" name="button_url" type="url" placeholder="https://tessy.co.ke" error={state.fields?.button_url} />
      </div>
      <div className="flex flex-wrap gap-2">
        <Submit>Send to all clients →</Submit>
        <TestButton />
      </div>
    </form>
  );
}

function TestButton() {
  return (
    <button type="submit" name="test" value="1" className={pillGhost}>
      Send me a test
    </button>
  );
}
