import { CASE_META, CASE_STUDIES, OTHER_BUILDS } from "../data";
import LIVE from "../live.json";
import { Link } from "react-router-dom";
import { BandHead } from "../ui";
import { MailShots } from "../sections";
import { DesignShow } from "../designShow";
import { AdBoard } from "../adBoard";

/* Every site we've built, as a plain grid of real screenshots: name, what it
   is, address. Every one opens the live site. "Not live" shows when it
   didn't answer the last check (tools/check-live.mjs). */
const host = (url) => new URL(url).hostname.replace(/^www\./, "");

const ROWS = [
  ...CASE_STUDIES.map((s) => ({ title: s.client, kind: CASE_META[s.client]?.sector ?? "", demo: s.demo, img: s.img, sticker: null })),
  ...OTHER_BUILDS.filter((b) => b.demo?.startsWith("http")).map((b) => ({ title: b.title, kind: b.kind, demo: b.demo, img: b.img, sticker: "Demo" })),
].map((r) => ({ ...r, live: LIVE.sites[r.demo] !== false }));

export default function Work() {
  const liveCount = ROWS.filter((r) => r.live).length;
  return (
    <>
      <section className="wrap plain-top" aria-labelledby="work-title">
        <h1 id="work-title" className="plain-title">
          Work<span className="dot">.</span>
        </h1>
        <p className="plain-sub">
          {liveCount} sites live: {CASE_STUDIES.length} for clients, the rest demos. Design, ads and emails below.
        </p>
        <nav className="jump" aria-label="Jump to">
          <a href="#sites" className="pill-link">Sites</a>
          <a href="#design" className="pill-link">Design & branding</a>
          <a href="#ads" className="pill-link">Ads</a>
          <a href="#emails" className="pill-link">Emails</a>
        </nav>
      </section>

      <section id="sites" className="wrap" aria-label="All sites">
        <ul className="shots shots-3">
          {ROWS.map((r) => (
            <li key={r.title}>
              <a href={r.demo} target="_blank" rel="noopener noreferrer" className="shot">
                <img src={r.img} alt={`${r.title} website`} width="1152" height="720" loading="lazy" decoding="async" />
                <b>
                  {r.title}
                  {r.sticker && <span className="sticker">{r.sticker}</span>}
                </b>
                <span>{r.kind}</span>
                <span className="shot-url">
                  {host(r.demo)} {r.live ? <span aria-hidden="true">↗</span> : <em>· not live</em>}
                </span>
                <span className="sr">(opens the site in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="design" className="wrap band" aria-labelledby="design-title">
        <BandHead title="Design & branding" id="design-title" note="Tap what you want, or describe it." />
        <DesignShow />
      </section>

      <section id="ads" className="wrap band" aria-labelledby="ads-title">
        <BandHead title="Ad campaigns" id="ads-title" note="Concept brands." />
        <AdBoard />
        <div className="band-end">
          <p>Every poster, campaign by campaign.</p>
          <Link to="/ads" className="act">
            All ads <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section id="emails" className="wrap band" aria-labelledby="emails-title">
        <BandHead title="Offer emails" id="emails-title" note="For our demo businesses. Tap one to see it all." />
        <MailShots />
      </section>
    </>
  );
}
