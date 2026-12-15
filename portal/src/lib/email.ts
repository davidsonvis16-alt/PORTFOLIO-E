import "server-only";

import { serverEnv } from "@/lib/env";

/* The one Tessy letter. A copy of letter() in the site's api/_emails.js, so
   portal emails, invoices, receipts, reminders and the Supabase auth emails
   all look the same: sticker logo with the email's kind on the right, a
   heavy heading with the pink dot, thin body, one black pill, thin footer. */

const SITE = "https://tessy.co.ke";
const PINK = "#e0479e";
const FONT = "Inter,Helvetica,Arial,sans-serif";

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const day = (d: number) => new Date(d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Nairobi" });

type Letter = {
  /** Small caps line on the right: Message, Offer, News… */
  kind: string;
  heading: string;
  /** HTML. Escape anything that came from a person. Paragraphs split on blank lines. */
  body: string;
  button?: { label: string; href: string };
  note?: string;
  preheader?: string;
};

export function letter({ kind, heading, body, button, note, preheader }: Letter) {
  const paras = body
    .split(/\n{2,}/)
    .map((p) => `<tr><td style="font-family:${FONT};font-size:15px;font-weight:300;line-height:1.65;color:#222;padding:0 0 22px">${p.replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(kind)}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader ?? "")}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff"><tr><td align="center" style="padding:40px 22px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
  <tr><td style="padding:0 0 44px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td valign="top"><a href="${SITE}"><img src="${SITE}/email/tessy-sticker.png" width="160" height="68" alt="TESSY" style="display:block;border:0"></a></td>
    <td valign="top" align="right" style="font-family:${FONT};font-size:11px;font-weight:300;line-height:1.6;color:#666;text-transform:uppercase;letter-spacing:1.2px">${esc(kind)}<br>${esc(day(Date.now()))}</td>
  </tr></table></td></tr>
  <tr><td style="font-family:${FONT};font-size:40px;font-weight:900;letter-spacing:-1.5px;line-height:1.02;color:#000;padding:0 0 16px">${esc(heading)}<span style="color:${PINK}">.</span></td></tr>
  ${paras}
  ${button ? `<tr><td style="padding:6px 0 34px"><a href="${esc(button.href)}" style="display:inline-block;background:#000;color:#fff;text-decoration:none;font-family:${FONT};font-size:15px;font-weight:800;padding:15px 30px;border-radius:999px">${esc(button.label)} &rarr;</a></td></tr>` : ""}
  <tr><td style="font-family:${FONT};font-size:15px;font-weight:300;color:#222;padding:0 0 36px">— <b style="font-weight:900;color:#000">Tessy</b></td></tr>
  <tr><td style="font-family:${FONT};font-size:11px;font-weight:300;line-height:1.7;color:#888;border-top:1px solid #e6e6e6;padding:18px 0 0">${note ? `${note}<br>` : ""}Tessy · Websites, apps, ads and design · All over Kenya<br><a href="${SITE}" style="color:#888">tessy.co.ke</a> · <a href="mailto:hello@tessy.co.ke" style="color:#888">hello@tessy.co.ke</a></td></tr>
</table></td></tr></table></body></html>`;
}

export const textOf = (lines: string[]) => [...lines, "", "— Tessy", "tessy.co.ke · hello@tessy.co.ke"].join("\n");

type Mail = { to: string; subject: string; html: string; text: string };

export async function sendEmail(to: string, subject: string, html: string, text: string, idempotencyKey?: string) {
  const env = serverEnv();
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}) },
    body: JSON.stringify({ from: env.ALERT_FROM, to: [to], reply_to: "hello@tessy.co.ke", subject, html, text }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
}

/** Many separate emails (each person sees only their own address), 100 per call. */
export async function sendBatch(mails: Mail[]) {
  const env = serverEnv();
  let sent = 0;
  for (let i = 0; i < mails.length; i += 100) {
    const chunk = mails.slice(i, i + 100).map((m) => ({ from: env.ALERT_FROM, to: [m.to], reply_to: "hello@tessy.co.ke", subject: m.subject, html: m.html, text: m.text }));
    const r = await fetch("https://api.resend.com/emails/batch", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify(chunk),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
    sent += chunk.length;
  }
  return sent;
}
