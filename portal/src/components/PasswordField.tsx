"use client";

import { useId, useState } from "react";
import { PASSWORD_RULES } from "@/lib/schemas";

const SETS = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnpqrstuvwxyz", "23456789", "!@#$%&*?-+="];

// 16 characters, at least one from each set, no look-alikes (0/O, 1/l/I).
function generate(length = 16) {
  const rnd = (n: number) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
  const all = SETS.join("");
  const chars = SETS.map((s) => s[rnd(s.length)]);
  while (chars.length < length) chars.push(all[rnd(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

type Props = {
  label: string;
  name: string;
  autoComplete: string;
  error?: string;
  /** New-password mode: rule checklist and a Generate button. */
  rules?: boolean;
  value?: string;
  onValue?: (v: string) => void;
  /** Controlled from outside (e.g. "Same again" follows the generator). */
  shown?: boolean;
  onGenerate?: (v: string) => void;
};

export function PasswordField({ label, name, autoComplete, error, rules, value, onValue, shown, onGenerate }: Props) {
  const fid = useId();
  const [own, setOwn] = useState("");
  const [show, setShow] = useState(false);
  const v = value ?? own;
  const set = (x: string) => (onValue ? onValue(x) : setOwn(x));
  const visible = shown ?? show;

  const pill = "rounded-full border border-line px-3 py-1 text-[12px] font-semibold text-ink hover:border-ink";

  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label htmlFor={fid} className="text-[13px] font-semibold text-ink">
          {label}
        </label>
        <div className="flex gap-2">
          {rules && (
            <button
              type="button"
              className={pill}
              onClick={() => {
                const g = generate();
                set(g);
                setShow(true);
                onGenerate?.(g);
              }}
            >
              Generate
            </button>
          )}
          {shown === undefined && (
            <button type="button" className={pill} onClick={() => setShow((s) => !s)} aria-controls={fid} aria-pressed={show}>
              {show ? "Hide" : "Show"}
            </button>
          )}
        </div>
      </div>
      <input
        id={fid}
        name={name}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        required
        value={v}
        onChange={(e) => set(e.target.value)}
        spellCheck={false}
        autoCapitalize="off"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fid}-err` : rules ? `${fid}-rules` : undefined}
        className="mt-1.5 block w-full border-0 border-b-2 border-ink bg-transparent px-0 py-2.5 font-mono text-[16px] outline-none focus:border-pink aria-invalid:border-danger"
      />
      {error && (
        <span id={`${fid}-err`} className="mt-1.5 block text-[13px] text-danger">
          {error}
        </span>
      )}
      {rules && (
        <ul id={`${fid}-rules`} className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
          {PASSWORD_RULES.map((r) => {
            const ok = r.test(v);
            return (
              <li key={r.label} className={ok ? "text-online" : "text-faint"}>
                {ok ? "✓" : "·"} {r.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
