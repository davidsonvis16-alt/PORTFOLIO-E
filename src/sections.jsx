import { BandHead, Mark } from "./ui";

/* Emails a business sends its own customers: the name in heavy black, then a
   small thin line on what it means. */
const EMAILS = [
  ["Order confirmations", "What they bought, the total, when it arrives."],
  ["Receipts & invoices", "With your logo, after every payment."],
  ["Payment reminders", "Days before it's due, with a Pay button."],
  ["Booking reminders", "The day before, so fewer no-shows."],
  ["Offers & news", "Sales and new menus, to people who said yes."],
  ["Your own address", "hello@yourbusiness.co.ke, not a Gmail."],
];

export function Emails() {
  return (
    <section id="emails" className="wrap band" aria-labelledby="emails-title">
      <BandHead n="05" title="Emails to your customers" id="emails-title" note="Sent by your site, with your logo." />
      <ul className="mails">
        {EMAILS.map(([name, body]) => (
          <li key={name} className="mail" data-reveal>
            <h3>{name}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ul>
      <Letters />
    </section>
  );
}

/* Our own three, shrunk onto the page: what a client actually gets. */
const LETTERS = [
  { kind: "Reminder", title: "Due in 5 days", rows: [["Service", "Website upkeep"], ["Due", "Fri 11 Dec"]], total: ["Amount", "KSh 3,000"], end: "pay" },
  { kind: "Invoice", no: "INV-3F9A2C", title: "Invoice", rows: [["Website — deposit", "KSh 12,500"], ["Due", "Sun 13 Dec"]], total: ["Total", "KSh 12,500"], end: "pay" },
  { kind: "Receipt", no: "RCT-T83920", title: "Payment received", rows: [["Method", "M-Pesa"], ["Paid", "Sun 6 Dec"]], total: ["Total paid", "KSh 12,500"], end: "stamp" },
];

function Letters() {
  return (
    <div className="letters" aria-label="Our reminder, invoice and receipt emails">
      {LETTERS.map((l) => (
        <article key={l.kind} className="letter" data-reveal>
          <header>
            <Mark />
            <span>
              {l.kind}
              {l.no && <b>{l.no}</b>}
            </span>
          </header>
          <h3>
            {l.title}
            <span className="dot">.</span>
          </h3>
          <dl>
            {l.rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
            <div className="letter-total">
              <dt>{l.total[0]}</dt>
              <dd>{l.total[1]}</dd>
            </div>
          </dl>
          {l.end === "pay" ? <span className="letter-pay">Pay {l.total[1]} →</span> : <span className="letter-stamp">PAID</span>}
          <p className="letter-sign">
            — <b>Tessy</b>
          </p>
        </article>
      ))}
    </div>
  );
}

const FAQ = [
  ["Do I own my website?", "Yes. The domain, the database and the content are in your name. We host the site and keep it running."],
  ["How long does it take?", "A landing page in about a week. Bigger sites, shops and apps take two to four weeks — you get a date before we start."],
  ["How do I pay?", "M-Pesa, Airtel Money or card. 60% to start and 40% at launch, at a fixed price agreed first."],
  ["Can you change my site later?", "Yes. Small changes are part of the monthly upkeep; bigger additions are priced before we do them."],
  ["Do you work outside Nairobi?", "All over Kenya. Everything happens by email, calls and M-Pesa, so where you are doesn't matter."],
  ["Can you do my logo and posters too?", "Yes — logos, brand kits, flyers, company profiles, packaging and ad posters, from KSh 1,000."],
];

export function Faq() {
  return (
    <section id="faq" className="wrap band" aria-labelledby="faq-title">
      <BandHead n="07" title="Questions" id="faq-title" note="Asked before almost every project." />
      <div className="faq">
        {FAQ.map(([q, a], i) => (
          <details key={q} className="faq-item" open={i === 0}>
            <summary>
              {q}
              <span className="faq-plus" aria-hidden="true" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

