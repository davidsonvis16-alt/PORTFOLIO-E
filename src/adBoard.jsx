import { Link } from "react-router-dom";
import { AD_CAMPAIGNS, adSrc } from "./data";

/* The campaigns as a staggered board: covers cut to different shapes, so no
   two neighbours line up. Each opens that campaign on /ads. */
const COVER_TONES = ["t-tomato", "t-lilac", "t-ink", "t-green", "t-pink", "t-blue"];
const COVER_SHAPES = ["is-tall", "is-square", "is-mid", "is-square", "is-tall", "is-mid"];

export function AdBoard() {
  return (
    <ul className="covers">
      {AD_CAMPAIGNS.map((c, i) => (
        <li key={c.key} className="cover-slot" data-reveal>
          <Link to={`/ads#${c.key}`} className={`cover ${COVER_TONES[i % COVER_TONES.length]}`}>
            <span className={`cover-img ${COVER_SHAPES[i % COVER_SHAPES.length]}`}>
              <img src={adSrc(c.key, c.cover, true)} alt="" width="640" height="800" loading="lazy" decoding="async" />
            </span>
            <span className="cover-text">
              <b>{c.name}</b>
              <span>{c.sector.split(" · ")[0]}</span>
              <span className="cover-go" aria-hidden="true">
                →
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
