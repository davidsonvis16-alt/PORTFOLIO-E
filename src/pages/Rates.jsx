import { AD_BUNDLE, AD_TERMS, DESIGN, MARKETING, OFFER_ENDS, mailLink } from "../data";
import { AdRows, PriceRows, Steps } from "../blocks";
import { Link } from "react-router-dom";
import { PayMethods, SecHead, BlockText } from "../ui";
import { Emails, Faq } from "../sections";

export default function Rates() {
  return (
    <>
      <section className="wrap page-top has-art" aria-labelledby="rates-title">
        <span className="idx rise">End-of-year prices until {OFFER_ENDS}</span>
        <h1 id="rates-title" className="page-title rise">
          <BlockText text="Prices" />
        </h1>
        <img className="page-art page-photo rise" src="/work/pages/prices.jpg" alt="A desk screen showing the time" width="900" height="900" decoding="async" />
        <p className="page-sub rise">Fixed prices. M-Pesa or bank.</p>
        <nav className="jump rise" aria-label="Jump to">
          <a href="#sites" className="pill-link">Websites</a>
          <a href="#ads" className="pill-link">Ad design</a>
          <a href="#design" className="pill-link">Design & branding</a>
          <a href="#marketing" className="pill-link">Marketing</a>
          <a href="#emails" className="pill-link">Emails</a>
          <a href="#paying" className="pill-link">Paying</a>
          <a href="#faq" className="pill-link">Questions</a>
        </nav>
      </section>

      <section id="sites" className="wrap sec" aria-labelledby="sites-title">
        <SecHead n="01" title="Websites" id="sites-title" note="Each plan includes the one before." />
        <PriceRows />
      </section>

      <section id="ads" className="wrap sec" aria-labelledby="ads-title">
        <SecHead n="02" title="Ad design" id="ads-title" note="Per poster, monthly, or a campaign." />
        <AdRows />
        <p className="fine">
          {AD_TERMS} {AD_BUNDLE}
        </p>
      </section>

      <section id="design" className="wrap sec" aria-labelledby="design-title">
        <SecHead n="03" title="Design & branding" id="design-title" note="Starting prices. Exact price agreed before we start." />
        <ul className="ledger">
          {DESIGN.map((d) => (
            <li key={d.key}>
              <span>
                {d.name}
                <small> — {d.blurb}</small>
              </span>
              <b>
                from {d.from.toLocaleString("en-US")}
                {d.unit ? ` ${d.unit}` : ""}
              </b>
            </li>
          ))}
        </ul>
      </section>

      <section id="marketing" className="wrap sec" aria-labelledby="marketing-title">
        <SecHead n="04" title="Marketing" id="marketing-title" note="We run it for you. Ad spend is yours." />
        <ul className="ledger">
          {MARKETING.map((d) => (
            <li key={d.key}>
              <span>
                {d.name}
                <small> — {d.blurb}</small>
              </span>
              <b>
                from {d.from.toLocaleString("en-US")}
                {d.unit ? ` ${d.unit}` : ""}
              </b>
            </li>
          ))}
        </ul>
      </section>

      <Emails />

      <section id="paying" className="wrap sec" aria-labelledby="paying-title">
        <SecHead n="06" title="How paying works" id="paying-title" note="60% to start, 40% at launch. Domain and database are yours." />
        <Steps />
        <div className="pay-strip">
          <PayMethods />
          <Link to="/pay" className="act act-solid">
            Pay an invoice <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Faq />
    </>
  );
}
