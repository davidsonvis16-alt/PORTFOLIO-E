import { CASE_META, CASE_STUDIES, OTHER_BUILDS } from "../data";
import LIVE from "../live.json";
import { Link } from "react-router-dom";
import { Mounted, BlockText, BandHead } from "../ui";
import { DesignShow } from "../designShow";
import { AdBoard } from "../adBoard";

/* Every site we've built, as one list. Each row shows what it is, its
   address, and whether it answered when we last checked
   (tools/check-live.mjs). Every row opens the site. */
const host = (url) => new URL(url).hostname.replace(/^www\./, "");

const ROWS = [
  ...CASE_STUDIES.map((s) => ({ title: s.client, kind: CASE_META[s.client]?.sector ?? "", demo: s.demo, sticker: null })),
  ...OTHER_BUILDS.filter((b) => b.demo?.startsWith("http")).map((b) => ({ title: b.title, kind: b.kind, demo: b.demo, sticker: "Demo" })),
].map((r) => ({ ...r, live: LIVE.sites[r.demo] !== false }));

export default function Work() {
  const liveCount = ROWS.filter((r) => r.live).length;
  return (
    <>
      <section className="wrap page-top has-art" aria-labelledby="work-title">
        <span className="idx rise">
          {liveCount} of {ROWS.length} live
        </span>
        <h1 id="work-title" className="page-title rise">
          <BlockText text="Work" />
        </h1>
        <Mounted set="work" className="page-art rise" />
        <p className="page-sub rise">Sites, design and ads.</p>
        <nav className="jump rise" aria-label="Jump to">
          <a href="#sites" className="pill-link">Sites</a>
          <a href="#design" className="pill-link">Design & branding</a>
          <a href="#ads" className="pill-link">Ads</a>
        </nav>
      </section>

      <section id="sites" className="wrap index" aria-label="All sites">
        <ul className="index-list">
          {ROWS.map((r) => (
            <li key={r.title}>
              <a href={r.demo} target="_blank" rel="noopener noreferrer" className="index-row">
                <span className="index-bullet" aria-hidden="true" />
                <span className="index-title">
                  <span className="index-name">
                    {r.title}
                    {r.sticker && <span className="sticker">{r.sticker}</span>}
                  </span>
                  <small>{r.kind}</small>
                </span>
                <span className="index-site">
                  <span className="index-domain">{host(r.demo)}</span>
                  {!r.live && <span className="index-live is-off">Not live</span>}
                </span>
                <span className="index-go" aria-hidden="true">
                  ↗
                </span>
                <span className="sr">(opens the site in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="design" className="wrap band" aria-labelledby="design-title">
        <BandHead n="02" title="Design & branding" id="design-title" note="Tap what you want, or describe it." />
        <DesignShow />
      </section>

      <section id="ads" className="wrap band" aria-labelledby="ads-title">
        <BandHead n="03" title="Ad campaigns" id="ads-title" note="Concept brands." />
        <AdBoard />
        <div className="band-end">
          <p>Every poster, campaign by campaign.</p>
          <Link to="/ads" className="act">
            All ads <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
