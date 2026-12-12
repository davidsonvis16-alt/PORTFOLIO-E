"use client";

import { useActionState } from "react";
import { Field, Notice, Submit } from "@/components/ui";
import type { FormState } from "@/lib/schemas";
import { inviteDeveloper, reassign } from "./actions";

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
