/* Builds supabase/emails/*.html from the same letter as every other Tessy
   email (api/_emails.js). Run: node scripts/auth-emails.mjs
   Then paste each file into Supabase → Authentication → Emails. */
import { writeFileSync } from "node:fs";
import { button, letter, para, heading } from "../api/_emails.js";

const LINK = "{{ .ConfirmationURL }}";
const emails = {
  "confirm-signup": { kind: "Welcome", h: "Confirm your account", p: "Tap below to confirm your email and open your Tessy account.", b: "Confirm my email", note: "Didn't sign up? Ignore this email." },
  "invite": { kind: "Welcome", h: "You're in", p: "We've set up a Tessy account for you. Tap below to set your password, then chat with us any time from the portal.", b: "Open my account", note: "Questions? Reply to this email." },
  "magic-link": { kind: "Sign in", h: "Sign in", p: "Tap below to sign in to your Tessy account. The link works once.", b: "Sign me in", note: "Didn't ask for this? Ignore it." },
  "reset-password": { kind: "Password", h: "Set a new password", p: "Tap below to choose a new password. The link works once and expires in an hour.", b: "Set a new password", note: "Didn't ask for this? Ignore it — your password stays the same." },
  "change-email": { kind: "Account", h: "Confirm your new email", p: "Tap below to move your Tessy account to this address.", b: "Confirm new email", note: "Didn't ask for this? Reply to this email." },
};

for (const [file, e] of Object.entries(emails)) {
  const html = letter({ kind: e.kind, date: false, preheader: e.p, body: heading(e.h) + para(e.p) + button(e.b, LINK), note: e.note });
  writeFileSync(new URL(`../supabase/emails/${file}.html`, import.meta.url), html + "\n");
}
console.log("Wrote", Object.keys(emails).length, "templates");
