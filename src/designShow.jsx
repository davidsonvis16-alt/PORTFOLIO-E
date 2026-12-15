import { useState } from "react";
import { Link } from "react-router-dom";
import { DESIGN } from "./data";

/* Design & branding, shown not told: each service has a small drawn sample
   for one of our ad brands, the kinds to pick from, and a line to describe
   anything else. "Order" carries the picks into the order form. */

const SERIF = "'Instrument Serif', Georgia, serif";

/* ---------- the samples ---------- */

const Roof = ({ c = "currentColor", w = 34 }) => (
  <svg width={w} height={w * 0.38} viewBox="0 0 70 26" aria-hidden="true">
    <path d="M4 24 L35 4 L66 24" fill="none" stroke={c} strokeWidth="6" strokeLinejoin="miter" />
  </svg>
);

const Star = ({ c }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={c} aria-hidden="true">
    <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
  </svg>
);

function LogoArt() {
  const g = "#1C3A2E";
  return (
    <div className="ds-art" style={{ background: "#F3EEE5", color: g }}>
      <div className="ds-logo-word">
        <Roof c={g} w={44} />
        <span style={{ fontFamily: SERIF, fontStyle: "italic" }}>haven</span>
      </div>
      <div className="ds-logo-row">
        <span className="ds-logo-icon" style={{ background: g }}>
          <Roof c="#E7C07A" w={40} />
        </span>
        <span className="ds-logo-badge" style={{ borderColor: g }}>
          <span style={{ fontFamily: SERIF, fontStyle: "italic" }}>h</span>
          <small>HOMES · NBI</small>
        </span>
        <span className="ds-logo-mono" style={{ background: "#fff" }}>
          <span style={{ fontFamily: SERIF, fontStyle: "italic", color: g }}>haven</span>
        </span>
      </div>
    </div>
  );
}

function KitArt() {
  const sw = [["#3B1430", "Plum"], ["#B03A73", "Berry"], ["#F5A9C0", "Blush"], ["#FDF1F3", "Milk"]];
  return (
    <div className="ds-art ds-kit" style={{ background: "#fff" }}>
      <div className="ds-kit-logo" style={{ color: "#3B1430" }}>
        <span style={{ fontFamily: SERIF, fontStyle: "italic" }}>Bella</span>
        <Star c="#B03A73" />
      </div>
      <div className="ds-kit-sw">
        {sw.map(([c, n]) => (
          <span key={c} style={{ background: c, color: c === "#FDF1F3" || c === "#F5A9C0" ? "#3B1430" : "#fff" }}>
            <b>{n}</b>
            {c}
          </span>
        ))}
      </div>
      <div className="ds-kit-type">
        <span style={{ fontFamily: SERIF, fontStyle: "italic" }}>Aa</span>
        <span style={{ fontWeight: 800 }}>Aa</span>
        <small>Headings · Body</small>
      </div>
    </div>
  );
}

function FlyerArt() {
  return (
    <div className="ds-art ds-flyer" style={{ background: "#FFF6E8" }}>
      <div className="ds-fly ds-fly-a" style={{ background: "#2B1206", color: "#FFF6E8" }}>
        <span className="ds-chew">CHEW</span>
        <b>The menu</b>
        {["Chicken burger", "Hot wings", "Family feast", "Fries"].map((x) => (
          <span key={x} className="ds-fly-line">
            {x}
            <i />
          </span>
        ))}
      </div>
      <div className="ds-fly ds-fly-b" style={{ background: "#FFB81C", color: "#2B1206" }}>
        <span className="ds-chew">CHEW</span>
        <b>
          Family
          <br />
          feast
        </b>
        <span className="ds-fly-tag" style={{ background: "#C8321E", color: "#fff" }}>
          8 pieces
        </span>
      </div>
    </div>
  );
}

function ProfileArt() {
  const g = "#1C3A2E";
  return (
    <div className="ds-art ds-prof" style={{ background: "#E9E3D8" }}>
      <div className="ds-prof-back" style={{ background: "#fff" }}>
        <i style={{ background: "#E7C07A" }} />
        <i />
        <i />
        <i style={{ width: "60%" }} />
      </div>
      <div className="ds-prof-cover" style={{ background: g, color: "#F3EEE5" }}>
        <Roof c="#E7C07A" w={30} />
        <span style={{ fontFamily: SERIF, fontStyle: "italic" }}>haven</span>
        <b>Company profile</b>
        <small>2027</small>
      </div>
    </div>
  );
}

function CardsArt() {
  const n = "#0F1A2E";
  const stripe = "repeating-linear-gradient(-45deg,#E63B2E 0 6px,#fff 6px 12px,#1D4ED8 12px 18px,#fff 18px 24px)";
  return (
    <div className="ds-art ds-cards" style={{ background: "#F1F2F4" }}>
      <div className="ds-letterhead">
        <b style={{ color: n }}>kinyozi</b>
        <i style={{ background: stripe }} />
        <span />
        <span />
        <span style={{ width: "50%" }} />
      </div>
      <div className="ds-card ds-card-back" style={{ background: n, color: "#fff" }}>
        <b>kinyozi</b>
        <i style={{ background: stripe }} />
      </div>
      <div className="ds-card ds-card-front" style={{ background: "#fff", color: n }}>
        <b>Otieno</b>
        <small>Head barber</small>
        <small>Book · 7am–9pm</small>
        <i style={{ background: stripe }} />
      </div>
    </div>
  );
}

function PackArt() {
  return (
    <div className="ds-art ds-pack" style={{ background: "#2B1A12" }}>
      <div className="ds-box">
        <div className="ds-box-lid">
          <b>
            peeza<span style={{ color: "#FF6A3D" }}>.</span>
          </b>
          <small>HOT · FRESH · 12 INCH</small>
        </div>
        <div className="ds-box-side" />
      </div>
      <span className="ds-sticker" style={{ background: "#FFC93C", color: "#1E0F0A" }}>
        Fired at
        <br />
        <b>400°</b>
      </span>
      <span className="ds-tag" style={{ background: "#FF6A3D" }}>
        peeza<span style={{ color: "#1E0F0A" }}>.</span>
      </span>
    </div>
  );
}

function EventArt() {
  return (
    <div className="ds-art ds-event" style={{ background: "#141414" }}>
      <div className="ds-rollup">
        <span className="ds-gymm">
          <i />
          GYMM
        </span>
        <b>
          RUN
          <br />
          CLUB
        </b>
        <small>SAT · 6AM · KAREN</small>
        <div className="ds-rollup-foot" />
      </div>
      <div className="ds-badge">
        <span className="ds-gymm">
          <i />
          GYMM
        </span>
        <b>PACER</b>
        <small>Wanjiku</small>
      </div>
    </div>
  );
}

function SeoArt() {
  return (
    <div className="ds-art ds-seo" style={{ background: "#fff" }}>
      <div className="ds-search">
        <span>chicken burger near me</span>
      </div>
      <div className="ds-result">
        <small>chew.co.ke › menu</small>
        <b>Chew — Burgers &amp; wings in Nairobi</b>
        <p>Crispy chicken burgers, wings and family feasts. Order online or walk in.</p>
      </div>
      <div className="ds-map">
        <span className="ds-pin" />
        <div>
          <b>Chew</b>
          <small>Burger restaurant · Open now</small>
        </div>
      </div>
    </div>
  );
}

/* Examples on /work/design/<key>: public/work/design/<key>-<n>.jpg, made by
   tools/design/render.mjs. Sample businesses, same as the ad posters. */
export const DESIGN_EXAMPLES = {
  logo: ["Chew — fried chicken", "kinyozi — barbers", "Bella — salon", "maji — water delivery", "Tumaini Academy — school", "duka la Mama — mini-mart", "peeza — pizza", "gymm — gym", "haven — homes to rent"],
  brandkit: ["haven — homes to rent", "Bella — salon", "gymm — gym"],
  flyer: ["Chew — A5 flyer", "peeza — trifold menu", "Bella — price list"],
  profile: ["haven — company profile", "gymm — profile & prices", "kinyozi — pitch deck"],
  cards: ["kinyozi — business cards", "haven — letterhead & cards", "Bella — cards & email signature"],
  packaging: ["Chew — bag, box & sticker", "Bella — jar labels", "peeza — pizza box"],
  event: ["gymm — open day", "Bella — masterclass", "haven — open house"],
  seo: ["kinyozi — Google Business profile", "haven — search results", "Chew — Google Maps pin"],
};

const ART = { logo: LogoArt, brandkit: KitArt, flyer: FlyerArt, profile: ProfileArt, cards: CardsArt, packaging: PackArt, event: EventArt, seo: SeoArt };

/* ---------- one service ---------- */

function Service({ d }) {
  const [picked, setPicked] = useState([]);
  const [other, setOther] = useState("");
  const Art = ART[d.key];
  const toggle = (k) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const want = [picked.length ? `${d.name}: ${picked.join(", ")}` : "", other.trim()].filter(Boolean).join(". ");
  const to = `/order?${new URLSearchParams({ p: d.key, ...(want ? { want } : {}) })}`;

  return (
    <li className="ds" data-reveal>
      {Art && <Art />}
      <div className="ds-body">
        <div className="ds-head">
          <h3>{d.name}</h3>
          <span className="ds-from">
            from KSh {d.from.toLocaleString("en-US")}
            {d.unit ? ` ${d.unit}` : ""}
          </span>
        </div>
        <p>{d.blurb}</p>
        <div className="ds-kinds" role="group" aria-label={`${d.name} — what you want`}>
          {d.kinds.map((k) => (
            <button key={k} type="button" className={`ds-kind${picked.includes(k) ? " on" : ""}`} aria-pressed={picked.includes(k)} onClick={() => toggle(k)}>
              {k}
            </button>
          ))}
        </div>
        <label className="ds-other">
          <span className="sr">Something different</span>
          <input value={other} onChange={(e) => setOther(e.target.value)} maxLength={300} placeholder="Something different? Describe it" />
        </label>
        <div className="ds-acts">
          <Link to={to} className="act act-solid ds-go">
            Order <span aria-hidden="true">→</span>
          </Link>
          {DESIGN_EXAMPLES[d.key] && (
            <a href={`/work/design/${d.key}`} target="_blank" rel="noopener" className="ds-view">
              View examples <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export function DesignShow() {
  return (
    <ul className="ds-list">
      {DESIGN.map((d) => (
        <Service key={d.key} d={d} />
      ))}
    </ul>
  );
}
