Every automatic Tessy email uses one letter design: `letter()` in `api/_emails.js` (the portal's `src/lib/email.ts` is a copy). These auth templates are built from it — after a design change run `node scripts/auth-emails.mjs`, then paste each into Supabase → Authentication → Emails (Templates).

| Template in Supabase | Subject | File |
|---|---|---|
| Confirm signup | Confirm your email | confirm-signup.html |
| Reset password | Reset your password | reset-password.html |
| Magic link | Your sign-in link | magic-link.html |
| Change email address | Confirm your new email | change-email.html |
| Invite user | You're invited to Tessy | invite.html |

## Client emails (sent by the site, not Supabase)

Built in `api/_emails.js`, same letter look as above.

| Email | When | Sent by |
|---|---|---|
| Maintenance reminder | 5 days before `services.maintenance_due_on` (needs `monthly_fee`) | `api/cron.js`, daily 9am Nairobi |
| Invoice | A new row in `invoices` | `api/cron.js`, next 9am run |
| Payment received + receipt | Paystack payment succeeds | `api/paystack.js` (webhook), right away |
| Receipt | You set `paid_at` on an invoice by hand | `api/cron.js` |

Vercel env vars needed besides the Resend ones: `SUPABASE_SERVICE_ROLE_KEY` (secret) and `CRON_SECRET` (any long random string).
Paystack → Settings → API Keys & Webhooks → Webhook URL: `https://tessy.co.ke/api/paystack`.
