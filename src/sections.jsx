import { BandHead } from "./ui";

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
      <MailShots />
    </section>
  );
}

/* Real offer emails for our demo businesses, rendered by tools/design/emails.mjs. */
const MAILS = [
  ["kahawa", "Kahawa & Crumb", "Welcome code"],
  ["jave", "Jave", "Weekend special"],
  ["kijani", "Kijani Kafe", "Happy hour"],
  ["petal", "Petal", "Flowers this week"],
  ["kiatu", "Maison Kiatu", "New stock"],
  ["eden", "Eden", "New phone in stock"],
];

export function MailShots() {
  return (
    <ul className="mailshots" aria-label="Example offer emails">
      {MAILS.map(([k, name, what]) => (
        <li key={k}>
          <a href={`/work/emails/${k}.jpg`} target="_blank" rel="noopener">
            <img src={`/work/emails/${k}.jpg`} alt={`${name}: ${what} email`} loading="lazy" />
          </a>
          <p><b>{name}</b> · {what}</p>
        </li>
      ))}
    </ul>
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

