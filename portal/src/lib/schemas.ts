import { z } from "zod";

const email = z.email("Enter a valid email.").trim().toLowerCase().max(120);
// Logging in accepts any existing password; new ones follow PASSWORD_RULES.
const password = z.string().min(1, "Enter your password.").max(72);
export const PASSWORD_RULES = [
  { label: "10+ characters", test: (v: string) => v.length >= 10 },
  { label: "A capital letter", test: (v: string) => /[A-Z]/.test(v) },
  { label: "A small letter", test: (v: string) => /[a-z]/.test(v) },
  { label: "A number", test: (v: string) => /[0-9]/.test(v) },
  { label: "A symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
] as const;
const newPassword = z
  .string()
  .max(72, "Keep it under 72 characters.")
  .refine((v) => PASSWORD_RULES.every((r) => r.test(v)), "Use 10+ characters with a capital, a small letter, a number and a symbol.");

export const signInSchema = z.object({ email, password });
export const magicLinkSchema = z.object({ email });
export const signUpSchema = z.object({
  full_name: z.string().trim().min(2, "Add your name.").max(80),
  company_name: z.string().trim().min(2, "Add your business name.").max(80),
  email,
  password: newPassword,
});
export const setPasswordSchema = z
  .object({ password: newPassword, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: "The passwords don't match.", path: ["confirm"] });

export const uuid = z.uuid();
export const reassignSchema = z.object({ client_id: uuid, dev_id: z.union([uuid, z.literal("")]) });
export const inviteSchema = z.object({ email, full_name: z.string().trim().min(2).max(80) });
export const promoSchema = z
  .object({
    subject: z.string().trim().min(3, "Add a subject.").max(120),
    heading: z.string().trim().min(2, "Add a heading.").max(60),
    message: z.string().trim().min(10, "Write the message.").max(3000),
    button_label: z.string().trim().max(30).optional().default(""),
    button_url: z.union([z.url({ protocol: /^https$/, message: "Use a full https:// link." }), z.literal("")]).optional().default(""),
    test: z.enum(["1"]).optional(),
  })
  .refine((v) => !v.button_label === !v.button_url, { message: "Give the button both a label and a link, or neither.", path: ["button_url"] });

export const ATTACHMENT_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "application/pdf"] as const;
export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
export const messageSchema = z
  .object({
    body: z.string().trim().max(4000),
    attachment_path: z.string().max(300).nullable(),
  })
  .refine((v) => v.body.length > 0 || v.attachment_path, { message: "Write a message or attach a file." });

export const notifySchema = z.object({ client_id: uuid });

// Field errors for a form, from a failed parse.
export type FormState = { error?: string; fields?: Record<string, string>; ok?: string };
export function fieldErrors(err: z.ZodError): FormState {
  const fields: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "form");
    fields[key] ??= issue.message;
  }
  return { fields };
}
