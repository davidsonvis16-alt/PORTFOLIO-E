/* Runs once a day (vercel.json → crons, 06:00 UTC = 9am in Nairobi):
     1. maintenance reminders, 5 days before services.maintenance_due_on
     2. invoices added since the last run (emailed_at is empty)
     3. receipts for invoices marked paid by hand (paid_at set, receipt_sent_at empty)
   Vercel calls it with "Authorization: Bearer $CRON_SECRET". */
import { select, update, client, dbReady } from "./_db.js";
import { maintenanceReminder, invoice, receipt, send, payLink, docNo } from "./_emails.js";

const DAYS_AHEAD = 5;
const ymd = (d) => d.toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" });

export default async function handler(req, res) {
  if (!process.env.CRON_SECRET || req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).end();
  if (!dbReady() || !process.env.RESEND_API_KEY) return res.status(503).json({ error: "Supabase service key or Resend key missing." });

  const bcc = process.env.CONTACT_TO;
  const done = { reminders: 0, invoices: 0, receipts: 0, errors: [] };
  const attempt = async (what, fn) => {
    try { await fn(); } catch (e) { console.error(`[cron] ${what}`, e); done.errors.push(`${what}: ${e.message}`); }
  };

  // 1. Maintenance due in 5 days, not yet reminded for this due date.
  const target = ymd(new Date(Date.now() + DAYS_AHEAD * 864e5));
  const services = await select("services", `status=eq.active&maintenance_due_on=eq.${target}&select=*`);
  for (const s of services.filter((s) => s.reminded_for !== s.maintenance_due_on && s.monthly_fee)) {
    await attempt(`reminder ${s.id}`, async () => {
      const c = await client(s.client_id);
      if (!c.email) return;
      const mail = maintenanceReminder({ client: c, service: s, payUrl: payLink({ amount: s.monthly_fee, ref: `Maintenance — ${s.name}`, email: c.email }) });
      await send({ to: c.email, bcc, ...mail, idempotencyKey: `reminder/${s.id}/${s.maintenance_due_on}` });
      await update("services", `id=eq.${s.id}`, { reminded_for: s.maintenance_due_on });
      done.reminders++;
    });
  }

  // 2. New invoices.
  const fresh = await select("invoices", "emailed_at=is.null&paid_at=is.null&select=*,service:services(name)");
  for (const inv of fresh) {
    await attempt(`invoice ${inv.id}`, async () => {
      const c = await client(inv.client_id);
      if (!c.email) return;
      const ref = `${docNo("INV", inv.id)} — ${inv.description}`.slice(0, 60);
      const mail = invoice({ client: c, inv, service: inv.service, payUrl: payLink({ amount: inv.amount, ref, invoice: inv.id, email: c.email }) });
      await send({ to: c.email, bcc, ...mail, idempotencyKey: `invoice/${inv.id}` });
      await update("invoices", `id=eq.${inv.id}`, { emailed_at: new Date().toISOString() });
      done.invoices++;
    });
  }

  // 3. Paid by hand (cash, till, bank): receipt.
  const paid = await select("invoices", "paid_at=not.is.null&receipt_sent_at=is.null&select=*");
  for (const inv of paid) {
    await attempt(`receipt ${inv.id}`, async () => {
      const c = await client(inv.client_id);
      if (!c.email) return;
      const mail = receipt({ client: c, amount: inv.amount, reference: docNo("INV", inv.id), method: inv.paid_via || "M-Pesa", paidAt: inv.paid_at, forWhat: inv.description });
      await send({ to: c.email, bcc, ...mail, idempotencyKey: `receipt/${inv.id}` });
      await update("invoices", `id=eq.${inv.id}`, { receipt_sent_at: new Date().toISOString() });
      done.receipts++;
    });
  }

  return res.status(200).json(done);
}
