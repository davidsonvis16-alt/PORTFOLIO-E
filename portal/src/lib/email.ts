import "server-only";

import { publicEnv, serverEnv } from "@/lib/env";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Same letter look as the site's emails: logo, heavy heading, pink dot.
export function letter({ heading, body, button, href }: { heading: string; body: string; button: string; href: string }) {
  const site = publicEnv.NEXT_PUBLIC_SITE_URL;
  return `<!doctype html><html><body style="margin:0;background:#fff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:40px 22px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;font-family:Inter,Helvetica,Arial,sans-serif;color:#111">
<tr><td style="padding-bottom:36px"><img src="https://tessy.co.ke/email/tessy-sticker.png" width="160" height="68" alt="TESSY" style="display:block;border:0"></td></tr>
<tr><td style="font-size:34px;font-weight:900;letter-spacing:-1px;line-height:1.08;padding-bottom:14px">${esc(heading)}<span style="color:#e0479e">.</span></td></tr>
<tr><td style="font-size:15px;font-weight:300;line-height:1.65;color:#333;padding-bottom:28px">${body}</td></tr>
<tr><td style="padding-bottom:34px"><a href="${esc(href)}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;font-size:15px;font-weight:800;padding:14px 28px;border-radius:999px">${esc(button)} &rarr;</a></td></tr>
<tr><td style="font-size:11px;font-weight:300;line-height:1.7;color:#888;border-top:1px solid #e6e6e6;padding-top:18px">Tessy client portal · <a href="${site}" style="color:#888">${esc(new URL(site).host)}</a></td></tr>
</table></td></tr></table></body></html>`;
}

export async function sendEmail(to: string, subject: string, html: string, text: string, idempotencyKey?: string) {
  const env = serverEnv();
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}) },
    body: JSON.stringify({ from: env.ALERT_FROM, to: [to], reply_to: "hello@tessy.co.ke", subject, html, text }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
}

export { esc };
