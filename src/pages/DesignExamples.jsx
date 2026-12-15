import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { DESIGN } from "../data";
import { DESIGN_EXAMPLES } from "../designShow";

/* /work/design/<key>: the examples for one design service, square, in a
   plain grid. Opened in a new tab from the Work page's "View examples". */
export default function DesignExamples() {
  const { key } = useParams();
  const d = DESIGN.find((x) => x.key === key);
  const list = DESIGN_EXAMPLES[key];
  useEffect(() => {
    if (d) setTimeout(() => (document.title = `${d.name} examples — Tessy`));
  }, [d]);
  if (!d || !list) return <Navigate to="/work" replace />;

  return (
    <section className="dx">
      <div className="dx-head">
        <h1>
          {d.name}
          <span className="dot">.</span>
        </h1>
        <p>
          {d.blurb} From KSh {d.from.toLocaleString("en-US")}
          {d.unit ? ` ${d.unit}` : ""}.
        </p>
      </div>
      <ul className="dx-grid">
        {list.map((title, i) => (
          <li key={title}>
            <img src={`/work/design/${key}-${i + 1}.jpg`} alt={`${d.name}: ${title}`} width="1000" height="1000" loading={i < 3 ? "eager" : "lazy"} />
            <span>{title}</span>
          </li>
        ))}
      </ul>
      <p className="dx-note">Sample businesses we made up to show the work. Yours is made from scratch for your business.</p>
      <div className="dx-acts">
        <Link to={`/order?p=${key}`} className="act act-solid">
          Order {d.name.toLowerCase()} <span aria-hidden="true">→</span>
        </Link>
        <Link to="/work#design" className="act">
          All design work
        </Link>
      </div>
    </section>
  );
}
