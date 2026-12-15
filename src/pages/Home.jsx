import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { REVIEWS, CASE_META, CASE_STUDIES, FACTS, PLACEHOLDER, WHAT_WE_DO } from "../data";
import { Contact, Steps } from "../blocks";
import { BandHead } from "../ui";

/* Plain on purpose: one line saying what we do, then our offers as real
   ads (made by tools/design/home-banners.mjs, showing real work), then the
   client sites as they actually look. White page, black type, pink dot. */

const SLIDES = [
  { key: "sites", to: "/rates#sites", alt: "Websites from KSh 30,000, with M-Pesa built in. We host it." },
  { key: "landing", to: "/order?p=landing", alt: "A landing page for KSh 15,000 (was 18,000), until 31 December." },
  { key: "logos", to: "/work/design/logo", alt: "Logos from KSh 3,500, in colour, black and white, and as an app icon." },
  { key: "ads", to: "/ads", alt: "Ad posters from KSh 1,000 for Instagram, TikTok, Facebook and WhatsApp Status." },
];

function AdSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = SLIDES.length;
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((x) => (x + 1) % n), 5000);
    return () => clearTimeout(t);
  }, [i, paused, n]);

  return (
    <div className="ads-top" aria-roledescription="carousel" aria-label="Offers" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="ads-frame">
        <div className="ads-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {SLIDES.map((s, k) => (
            <Link key={s.key} to={s.to} className="ads-slide" aria-hidden={k !== i} tabIndex={k === i ? 0 : -1}>
              <picture>
                <source media="(min-width: 700px)" srcSet={`/home/${s.key}-wide.jpg`} width="1600" height="600" />
                <img src={`/home/${s.key}-square.jpg`} alt={s.alt} width="900" height="900" loading={k ? "lazy" : "eager"} fetchpriority={k ? undefined : "high"} />
              </picture>
            </Link>
          ))}
        </div>
        <button type="button" className="ads-arrow prev" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous offer">
          ←
        </button>
        <button type="button" className="ads-arrow next" onClick={() => setI((i + 1) % n)} aria-label="Next offer">
          →
        </button>
      </div>
      <div className="ads-dots">
        {SLIDES.map((s, k) => (
          <button key={s.key} type="button" onClick={() => setI(k)} aria-label={`Offer ${k + 1}`} aria-current={k === i} className={k === i ? "on" : ""} />
        ))}
      </div>
    </div>
  );
}

function Top() {
  return (
    <section className="wrap home-top" aria-labelledby="hero-title">
      <h1 id="hero-title" className="home-title">
        Websites, apps, design and ads for businesses all over Kenya<span className="dot">.</span>
      </h1>
      <AdSlider />
    </section>
  );
}

function ClientWork() {
  return (
    <section id="work" className="wrap band" aria-labelledby="work-title">
      <BandHead title="Client work" id="work-title" note="Live and in use." />
      <ul className="shots">
        {CASE_STUDIES.map((s) => {
          const meta = CASE_META[s.client] ?? {};
          return (
            <li key={s.n}>
              <a href={s.demo} target="_blank" rel="noopener noreferrer" className="shot">
                <img src={s.img} alt={`${s.client} website`} width="1152" height="720" loading="lazy" decoding="async" />
                <b>{s.client}</b>
                <span>
                  {meta.sector}
                  {meta.location && meta.location !== PLACEHOLDER ? ` · ${meta.location}` : ""}
                </span>
                <span className="shot-url">
                  {s.domain} <span aria-hidden="true">↗</span>
                </span>
                <span className="sr">(opens the live site in a new tab)</span>
              </a>
            </li>
          );
        })}
      </ul>
      <ul className="reviews">
        {REVIEWS.map((r) => (
          <li key={r.for} className="review">
            <blockquote>“{r.quote}”</blockquote>
            <div className="review-who">
              <img src={r.dp} alt="" width="48" height="48" loading="lazy" />
              <span>
                <b>{r.who}</b>
                {r.for}
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="band-end">
        <p>
          {FACTS[0].value} client sites, {FACTS[1].value} demos.
        </p>
        <Link to="/work" className="act">
          See all the work <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section id="build" className="wrap band" aria-labelledby="build-title">
      <BandHead title="What we do" id="build-title" note="Pick one, or all of it." />
      <ul className="does">
        {WHAT_WE_DO.map(({ name, line, to }) => (
          <li key={name}>
            <Link to={to} className="do-row">
              <b>{name}</b>
              <span>{line}</span>
              <span className="do-go" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="wrap band" aria-labelledby="how-title">
      <BandHead title="How it works" id="how-title" note="60% to start, 40% at launch." />
      <Steps />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Top />
      <ClientWork />
      <WhatWeDo />
      <HowItWorks />
      <Contact />
    </>
  );
}
