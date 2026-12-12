import { z } from "zod";

const email = z.email("Enter a valid email.").trim().toLowerCase().max(120);
const password = z.string().min(8, "Use at least 8 characters.").max(72);

export const signInSchema = z.object({ email, password });
export const magicLinkSchema = z.object({ email });
export const signUpSchema = z.object({
  full_name: z.string().trim().min(2, "Add your name.").max(80),
  company_name: z.string().trim().min(2, "Add your business name.").max(80),
  email,
  password,
});
export const setPasswordSchema = z
  .object({ password, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: "The passwords don't match.", path: ["confirm"] });

export const uuid = z.uuid();
export const reassignSchema = z.object({ client_id: uuid, dev_id: z.union([uuid, z.literal("")]) });
export const inviteSchema = z.object({ email, full_name: z.string().trim().min(2).max(80) });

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
