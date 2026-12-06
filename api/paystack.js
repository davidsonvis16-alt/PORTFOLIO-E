/* Paystack webhook, at /api/paystack. Set it in Paystack → Settings →
   API Keys & Webhooks → Live (and Test) Webhook URL:
     https://tessy.co.ke/api/paystack
   On a successful charge it emails the payer a receipt (copy to
   CONTACT_TO) and, if the payment was for an invoice, marks it paid.
   The event body is never trusted: the payment is checked again with
   Paystack's verify endpoint using the secret key. */
import { update, dbReady } from "./_db.js";
import { receipt, send } from "./_emails.js";

const METHODS = { mobile_money: "M-Pesa", card: "Card", bank: "Bank", bank_transfer: "Bank transfer", ussd: "USSD", apple_pay: "Apple Pay" };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const key = process.env.PAYSTACK_SECRET_KEY;
  if (!key) return res.status(503).end();

  const event = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  const reference = event?.data?.reference;
  if (event.event !== "charge.success" || !/^[A-Za-z0-9_.=-]{6,100}$/.test(reference || "")) return res.status(200).json({ ignored: true });

  const r = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, { headers: { Authorization: `Bearer ${key}` } });
  const out = await r.json().catch(() => ({}));
  const d = out?.data;
  if (!r.ok || d?.status !== "success") return res.status(200).json({ ignored: true });

  const meta = typeof d.metadata === "string" ? JSON.parse(d.metadata || "{}") : d.metadata || {};
  const email = d.customer?.email;
  const name = [d.customer?.first_name, d.customer?.last_name].filter(Boolean).join(" ");

  try {
    if (email && process.env.RESEND_API_KEY) {
      const mail = receipt({
        client: { email, name },
        amount: Math.round(d.amount / 100),
        reference,
        method: METHODS[d.channel] || d.channel,
        paidAt: d.paid_at || Date.now(),
        forWhat: meta.order_ref && meta.order_ref !== "—" ? meta.order_ref : "Payment",
      });
      await send({ to: email, bcc: process.env.CONTACT_TO, ...mail, idempotencyKey: `receipt/${reference}` });
    }
    if (UUID.test(meta.invoice_id || "") && dbReady()) {
      await update("invoices", `id=eq.${meta.invoice_id}&paid_at=is.null`, { paid_at: d.paid_at || new Date().toISOString(), paid_via: METHODS[d.channel] || d.channel, receipt_sent_at: new Date().toISOString() });
    }
  } catch (e) {
    console.error("[paystack]", e);
    return res.status(500).end(); // Paystack retries
  }
  return res.status(200).json({ ok: true });
}
