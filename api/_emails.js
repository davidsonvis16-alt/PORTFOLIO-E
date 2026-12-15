/* Tessy's client emails, written as letters: the block TESSY logo, a heavy
   black heading with the pink dot, thin body text, sharp ledger lines and
   one black pill button. Files starting with "_" in /api are not served as
   functions on Vercel; this one is shared by cron.js and paystack.js.

   Each builder returns { subject, html, text }. Amounts are whole KSh. */

const SITE = "https://tessy.co.ke";
const PINK = "#e0479e";
const FONT = "Inter,Helvetica,Arial,sans-serif";

export const ksh = (n) => `KSh ${Number(n || 0).toLocaleString("en-US")}`;
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const day = (d) => new Date(d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "Africa/Nairobi" });
export const docNo = (prefix, id) => `${prefix}-${String(id).replace(/[^a-z0-9]/gi, "").slice(0, 6).toUpperCase()}`;
const first = (name) => String(name || "").trim().split(/\s+/)[0] || "there";

export function payLink({ amount, ref, invoice, email }) {
  const q = new URLSearchParams({ amount: String(amount), ref });
  if (invoice) q.set("invoice", invoice);
  if (email) q.set("email", email);
  return `${SITE}/pay?${q}`;
}

/* ---------- pieces ---------- */

export const heading = (t) => `<tr><td style="font-family:${FONT};font-size:40px;font-weight:900;letter-spacing:-1.5px;line-height:1.02;color:#000;padding:0 0 16px">${esc(t)}<span style="color:${PINK}">.</span></td></tr>`;

export const para = (html) => `<tr><td style="font-family:${FONT};font-size:15px;font-weight:300;line-height:1.65;color:#222;padding:0 0 22px">${html}</td></tr>`;

export const button = (label, href) => `<tr><td style="padding:6px 0 34px"><a href="${esc(href)}" style="display:inline-block;background:#000;color:#fff;text-decoration:none;font-family:${FONT};font-size:15px;font-weight:800;padding:15px 30px;border-radius:999px">${esc(label)} &rarr;</a></td></tr>`;

/* Label / value lines between hairlines, like a paper ledger. */
function ledger(rows, total) {
  const line = ([k, v]) => `<tr>
    <td style="font-family:${FONT};font-size:13px;font-weight:300;color:#666;padding:11px 0;border-top:1px solid #e6e6e6">${esc(k)}</td>
    <td align="right" style="font-family:${FONT};font-size:14px;font-weight:600;color:#000;padding:11px 0;border-top:1px solid #e6e6e6">${esc(v)}</td></tr>`;
  const sum = total
    ? `<tr><td style="font-family:${FONT};font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:1px;color:#000;padding:14px 0 0;border-top:3px solid #000">${esc(total[0])}</td>
       <td align="right" style="font-family:${FONT};font-size:26px;font-weight:900;letter-spacing:-.5px;color:#000;padding:12px 0 0;border-top:3px solid #000">${esc(total[1])}</td></tr>`
    : "";
  return `<tr><td style="padding:0 0 30px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows.map(line).join("")}${sum}</table></td></tr>`;
}

const stamp = (word) => `<tr><td style="padding:0 0 22px"><span style="display:inline-block;font-family:${FONT};font-size:13px;font-weight:900;letter-spacing:3px;color:${PINK};border:2px solid ${PINK};padding:6px 12px">${esc(word)}</span></td></tr>`;

/* The letter: every automatic Tessy email uses this one layout (the
   Supabase auth templates are built from it by scripts/auth-emails.mjs,
   and portal/src/lib/email.ts is a copy). Logo and document line on top, "To" block, body, sign-off,
   thin footer. */
export function letter({ kind, number, date, to, body, note, preheader }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(kind)}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader || "")}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff"><tr><td align="center" style="padding:40px 22px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
  <tr><td style="padding:0 0 44px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td valign="top"><a href="${SITE}"><img src="${SITE}/email/tessy-sticker.png" width="160" height="68" alt="TESSY" style="display:block;border:0"></a></td>
    <td valign="top" align="right" style="font-family:${FONT};font-size:11px;font-weight:300;line-height:1.6;color:#666;text-transform:uppercase;letter-spacing:1.2px">${esc(kind)}${number ? `<br><b style="font-weight:800;color:#000">${esc(number)}</b>` : ""}${date === false ? "" : `<br>${esc(day(date || Date.now()))}`}</td>
  </tr></table></td></tr>
  ${to ? `<tr><td style="font-family:${FONT};font-size:12px;font-weight:300;line-height:1.6;color:#666;padding:0 0 26px"><span style="text-transform:uppercase;letter-spacing:1.2px">To</span><br><b style="font-weight:700;color:#000;font-size:14px">${esc(to.name || to.email)}</b>${to.business ? `<br>${esc(to.business)}` : ""}</td></tr>` : ""}
  ${body}
  <tr><td style="font-family:${FONT};font-size:15px;font-weight:300;color:#222;padding:0 0 36px">— <b style="font-weight:900;color:#000">Tessy</b></td></tr>
  <tr><td style="font-family:${FONT};font-size:11px;font-weight:300;line-height:1.7;color:#888;border-top:1px solid #e6e6e6;padding:18px 0 0">${note ? `${note}<br>` : ""}Tessy · Websites, apps, ads and design · All over Kenya<br><a href="${SITE}" style="color:#888">tessy.co.ke</a> · <a href="mailto:hello@tessy.co.ke" style="color:#888">hello@tessy.co.ke</a></td></tr>
</table></td></tr></table></body></html>`;
}

const textOf = (lines) => [...lines, "", "— Tessy", "tessy.co.ke · hello@tessy.co.ke"].join("\n");

/* ---------- the emails ---------- */

/* 5 days before a service's maintenance_due_on. */
export function maintenanceReminder({ client, service, payUrl }) {
  const amount = ksh(service.monthly_fee);
  const due = day(service.maintenance_due_on);
  const rows = [["Service", service.name], ...(service.domain ? [["Domain", service.domain]] : []), ["Due", due]];
  return {
    subject: `Maintenance due ${due} — ${service.name}`,
    html: letter({
      kind: "Reminder",
      date: Date.now(),
      to: client,
      preheader: `${amount} due on ${due}.`,
      body:
        heading("Maintenance due in 5 days") +
        para(`Hi ${esc(first(client.name))}, upkeep for <b style="font-weight:700;color:#000">${esc(service.name)}</b> is due on ${esc(due)}. It keeps the site online, fast, backed up and safe.`) +
        ledger(rows, ["Amount", amount]) +
        button(`Pay ${amount}`, payUrl),
      note: "Paid already? Ignore this one.",
    }),
    text: textOf([`Hi ${first(client.name)},`, "", `Maintenance for ${service.name} is due on ${due}: ${amount}.`, `Pay: ${payUrl}`, "", "Paid already? Ignore this one."]),
  };
}

/* A new row in invoices. */
export function invoice({ client, inv, service, payUrl }) {
  const number = docNo("INV", inv.id);
  const amount = ksh(inv.amount);
  const rows = [[inv.description, amount], ...(service ? [["For", service.name]] : []), ...(inv.due_on ? [["Due", day(inv.due_on)]] : [])];
  return {
    subject: `Invoice ${number} — ${amount}`,
    html: letter({
      kind: "Invoice",
      number,
      date: inv.created_at,
      to: client,
      preheader: `${amount}${inv.due_on ? `, due ${day(inv.due_on)}` : ""}.`,
      body: heading("Invoice") + para(`Hi ${esc(first(client.name))}, here's your invoice. Pay by M-Pesa or card.`) + ledger(rows, ["Total", amount]) + button(`Pay ${amount}`, payUrl),
      note: "Payments go through Paystack. Your receipt comes by email.",
    }),
    text: textOf([`Invoice ${number}`, "", `${inv.description}: ${amount}`, inv.due_on ? `Due: ${day(inv.due_on)}` : "", `Pay: ${payUrl}`]),
  };
}

/* After a payment: confirmation and receipt in one letter. */
export function receipt({ client, amount, reference, method, paidAt, forWhat }) {
  const number = docNo("RCT", reference);
  const sum = ksh(amount);
  const rows = [["For", forWhat || "Payment"], ["Paid", day(paidAt)], ["Method", method || "Paystack"], ["Reference", reference]];
  return {
    subject: `Payment received — ${sum}`,
    html: letter({
      kind: "Receipt",
      number,
      date: paidAt,
      to: client,
      preheader: `We got ${sum}. Thank you.`,
      body: heading("Payment received") + para(`Thanks, ${esc(first(client.name))}. We got ${sum}. Keep this as your receipt.`) + stamp("PAID") + ledger(rows, ["Total paid", sum]),
      note: "Questions about this payment? Reply to this email.",
    }),
    text: textOf([`Receipt ${number}`, "", `Payment received: ${sum}`, `For: ${forWhat || "Payment"}`, `Paid: ${day(paidAt)}`, `Method: ${method || "Paystack"}`, `Reference: ${reference}`]),
  };
}

/* ---------- sending ---------- */

export async function send({ to, bcc, subject, html, text, idempotencyKey }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}) },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Tessy <onboarding@resend.dev>",
      to: [to],
      ...(bcc ? { bcc: [bcc] } : {}),
      reply_to: "hello@tessy.co.ke",
      subject,
      html,
      text,
    }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status}: ${await r.text()}`);
  return r.json();
}
