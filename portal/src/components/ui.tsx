"use client";

import { useFormStatus } from "react-dom";
import type { ComponentProps, ReactNode } from "react";

export const pill = "inline-flex items-center justify-center gap-2 rounded-full px-5 h-11 text-[15px] font-semibold transition-colors disabled:opacity-50 disabled:pointer-events-none";
export const pillSolid = `${pill} bg-ink text-white hover:bg-pink`;
export const pillGhost = `${pill} border border-line text-ink hover:border-ink`;

export function Submit({ children, className = pillSolid }: { children: ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} disabled={pending} aria-busy={pending}>
      {pending ? "One moment…" : children}
    </button>
  );
}

type FieldProps = ComponentProps<"input"> & { label: string; error?: string; hint?: string };
export function Field({ label, error, hint, id, name, ...rest }: FieldProps) {
  const fid = id ?? name;
  return (
    <label htmlFor={fid} className="block">
      <span className="block text-[13px] font-semibold text-ink">{label}</span>
      <input
        id={fid}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-err` : undefined}
        className="mt-1.5 block w-full border-0 border-b-2 border-ink bg-transparent px-0 py-2.5 text-[16px] outline-none placeholder:text-faint focus:border-pink aria-invalid:border-danger"
        {...rest}
      />
      {error ? (
        <span id={`${fid}-err`} className="mt-1.5 block text-[13px] text-danger">
          {error}
        </span>
      ) : hint ? (
        <span className="mt-1.5 block text-[13px] text-sub">{hint}</span>
      ) : null}
    </label>
  );
}

export function Notice({ tone = "ok", children }: { tone?: "ok" | "error"; children: ReactNode }) {
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`border-l-4 py-2 pl-3 text-[14px] ${tone === "error" ? "border-danger text-danger" : "border-online text-ink"}`}>
      {children}
    </p>
  );
}
