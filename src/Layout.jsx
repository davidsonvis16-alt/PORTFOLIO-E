import { Suspense, useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useRevealAll } from "./tokens";
import { EMAIL, LINE, WHAT_WE_DO, SITE_NAV, mailLink } from "./data";
import { BlockText, HashLink, Icon } from "./ui";
import { useCart } from "./cart";
import { Search } from "./Search";
import { useSession } from "./supabase";

/* The Services dropdown, set out like a hosting company's menu: grouped
   links with an icon, a name and one line each, and a coloured card on the
   right that starts an order. Each link opens the order page with that
   package already in the cart. */

function ServicesMenu({ open, onClose }) {
  return (
    <div
      id="services"
      className={`mega ${open ? "is-open" : ""}`}
      hidden={!open}
    >
      <div className="mega-panel">
        <ul className="mega-col mega-five">
          {WHAT_WE_DO.map((sv) => (
            <li key={sv.name}>
              <Link to={sv.to} className="mega-link" onClick={onClose}>
                <span className="mega-ic">
                  <Icon name={sv.icon} />
                </span>
                <span className="mega-text">
                  <b>{sv.name}</b>
                  <span>{sv.line}</span>
                </span>
                <span className="mega-go" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/order" className="mega-card t-ink" onClick={onClose}>
          <span className="mega-card-k">Build your order</span>
          <b>Pick a package, send it.</b>
          <span>
            Fixed price in a day.
          </span>
          <span className="mega-card-go" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}

/* White by default. The moon switches to dark and back; the choice is kept
   in this browser (index.html applies it before the page draws). */
function ThemeToggle({ wide = false }) {
  const [dark, setDark] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark");
  const flip = () => {
    const next = !dark;
    setDark(next);
    if (next) document.documentElement.dataset.theme = "dark";
    else delete document.documentElement.dataset.theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next ? "#0c0c0c" : "#ffffff");
    try {
      localStorage.setItem("tessy-theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button type="button" className={wide ? "sheet-theme" : "cart-pill theme-pill"} onClick={flip} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={dark}>
      {wide && (dark ? "Light mode" : "Dark mode")}
      <Icon name={dark ? "sun" : "moon"} size={17} />
    </button>
  );
}

function Header() {
  /* The menu remembers where it was opened; navigating anywhere closes it. */
  const { pathname, hash } = useLocation();
  const here = pathname + hash;
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === here;
  const close = () => setOpenAt(null);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isOn = (to) =>
    to.startsWith("/#")
      ? pathname === "/" && hash === to.slice(1)
      : pathname === to;

  /* Services dropdown: opens on hover or click, closes on Escape, a click
     outside, or moving to another page. */
  const [mega, setMega] = useState(false);
  const megaWrap = useRef(null);
  const leaveTimer = useRef();
  useEffect(() => setMega(false), [pathname, hash]);
  useEffect(() => {
    if (!mega) return;
    const onKey = (e) => e.key === "Escape" && setMega(false);
    const onDown = (e) =>
      megaWrap.current &&
      !megaWrap.current.contains(e.target) &&
      setMega(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [mega]);
  const hoverOpen = () => {
    clearTimeout(leaveTimer.current);
    setMega(true);
  };
  const hoverClose = () => {
    leaveTimer.current = setTimeout(() => setMega(false), 180);
  };
  const cart = useCart();
  const session = useSession();

  /* Search opens from the header button, Ctrl/⌘ K, or "/" when not typing. */
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    const onKey = (e) => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="hdr">
      <div className="wrap hdr-row">
        <button
          className={`hdr-menu ${open ? "is-open" : ""}`}
          onClick={() => setOpenAt(open ? null : here)}
          aria-expanded={open}
          aria-controls="menu"
        >
          <span className="burger" aria-hidden="true">
            <i />
            <i />
          </span>
          {open ? "Close" : "Menu"}
        </button>
        <div
          className="hdr-navwrap"
          ref={megaWrap}
          onMouseLeave={hoverClose}
          onMouseEnter={() => mega && clearTimeout(leaveTimer.current)}
        >
          <nav className="hdr-nav" aria-label="Main">
            <button
              type="button"
              className={`pill-link mega-btn ${mega ? "is-open" : ""}`}
              aria-expanded={mega}
              aria-controls="services"
              onClick={() => setMega((v) => !v)}
              onMouseEnter={hoverOpen}
            >
              Services
              <Icon name="chev" size={12} className="mega-chev" />
            </button>
            {SITE_NAV.map((n) => (
              <HashLink
                key={n.to}
                to={n.to}
                className="pill-link"
                aria-current={isOn(n.to) ? "page" : undefined}
              >
                {n.label}
              </HashLink>
            ))}
          </nav>
          <ServicesMenu open={mega} onClose={() => setMega(false)} />
        </div>
        <Link
          to="/"
          className="hdr-logo"
          aria-label="Tessy — home"
          onClick={close}
        >
          <img className="hdr-sticker" src="/brand/tessy-sticker.svg" alt="Tessy" width="160" height="80" />
        </Link>
        <div className="hdr-end">
          <ThemeToggle />
          <button type="button" className="cart-pill" onClick={() => setSearching(true)} aria-label="Search (Ctrl K)">
            <Icon name="search" size={17} />
          </button>
          <Link to={session ? "/account" : "/login"} className={`cart-pill acct-pill ${session ? "is-in" : ""}`} aria-label={session ? "Your account" : "Log in or sign up"}>
            <Icon name="user" size={17} />
          </Link>
          <Link
            to="/order"
            className="cart-pill"
            aria-label={`Your order, ${cart.count} item${cart.count === 1 ? "" : "s"}`}
          >
            <Icon name="bag" size={17} />
            {cart.count > 0 && <span className="cart-count">{cart.count}</span>}
          </Link>
          <Link to="/order" className="talk">
            <span className="talk-long">Start a project</span>
            <span className="talk-short" aria-hidden="true">
              Start
            </span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <div
        id="menu"
        className={`sheet ${open ? "is-open" : ""}`}
        hidden={!open}
      >
        <nav className="wrap sheet-nav" aria-label="Main">
          {SITE_NAV.map((n, i) => (
            <HashLink
              key={n.to}
              to={n.to}
              onClick={close}
              style={{ "--d": `${i * 45}ms` }}
            >
              {n.label}
              <span aria-hidden="true">→</span>
            </HashLink>
          ))}
          {session ? (
            <Link to="/account" onClick={close} className="sheet-acct" style={{ "--d": `${(SITE_NAV.length - 1) * 45}ms` }}>
              Your account
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <div className="sheet-auth" style={{ "--d": `${(SITE_NAV.length - 1) * 45}ms` }}>
              <Link to="/login" onClick={close}>
                Log in
              </Link>
              <Link to="/login?mode=signup" onClick={close}>
                Sign up
              </Link>
            </div>
          )}
          <ThemeToggle wide />
          <Link
            to="/order"
            onClick={close}
            className="sheet-order"
            style={{ "--d": `${(SITE_NAV.length - 0.5) * 45}ms` }}
          >
            Order a site, app or ads
            <span aria-hidden="true">
              {cart.count ? `${cart.count} in cart →` : "→"}
            </span>
          </Link>
          <a
            href={mailLink("Hi Tessy, I'd like to start a project.")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="sheet-talk"
            style={{ "--d": `${SITE_NAV.length * 45}ms` }}
          >
            Start a project by email
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
      <Search open={searching} onClose={() => setSearching(false)} />
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-row">
        <Link to="/" aria-label="Tessy — home" className="foot-logo">
          <img className="hdr-sticker" src="/brand/tessy-sticker.svg" alt="Tessy" width="160" height="80" loading="lazy" />
        </Link>
        <p className="foot-tag">{LINE}</p>
        <nav className="foot-links" aria-label="Contact">
          <Link to="/pay" className="ulink">
            Pay an invoice
          </Link>
          {EMAIL && (
            <a href={`mailto:${EMAIL}`} className="ulink">
              {EMAIL}
            </a>
          )}
        </nav>
        <p className="foot-note">
          © {new Date().getFullYear()} Tessy. Ad campaigns shown are concepts,
          not client work.
        </p>
      </div>
    </footer>
  );
}

/* The floating chat pill (phones) waits until the top of the page — which
   has its own buttons — has scrolled away. */
function useScrolledPast(px) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const check = () => setPast(window.scrollY > px);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [px]);
  return past;
}

/* A thin strip at the bottom, like Wikipedia's: the site only keeps what it
   needs to work (your cart and your log-in), and says so once. The choice is
   remembered in this browser. */
const COOKIE_KEY = "tessy-cookies";
function CookieNote() {
  const [open, setOpen] = useState(() => {
    try {
      return !localStorage.getItem(COOKIE_KEY);
    } catch {
      return false;
    }
  });
  if (!open) return null;
  const ok = () => {
    try {
      localStorage.setItem(COOKIE_KEY, "essential");
    } catch {}
    setOpen(false);
  };
  return (
    <div className="cookie" role="region" aria-label="Cookies">
      <span className="cookie-tape" aria-hidden="true" />
      <svg className="cookie-pic" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 6a26 26 0 1 0 26 27 9 9 0 0 1-10-9 9 9 0 0 1-8-10 8 8 0 0 1-8-8z" fill="#e9b872" />
        <rect x="20" y="24" width="6" height="6" fill="currentColor" />
        <rect x="34" y="38" width="6" height="6" fill="currentColor" />
        <rect x="18" y="40" width="5" height="5" fill="currentColor" />
        <rect x="40" y="26" width="4" height="4" fill="currentColor" />
      </svg>
      <div className="cookie-text">
        <b className="cookie-title">
          <BlockText text="Cookies" />
        </b>
        <p>Only the ones the site needs — your cart and your log-in. No tracking, no ads.</p>
      </div>
      <button type="button" className="cookie-ok" onClick={ok}>
        OK
      </button>
    </div>
  );
}

/* Each page names itself in the browser tab and in search results. */
const TITLES = {
  "/": ["Tessy — Websites, apps & ads, Kenya", "Websites, apps, emails and ad campaigns for businesses all over Kenya. Fixed prices, M-Pesa built in, we host."],
  "/work": ["Work — Tessy", "Every site we've built, live: client sites and demos for restaurants, shops, schools and more in Kenya."],
  "/ads": ["Ads — Tessy", "Ad posters for Instagram, Facebook, TikTok and WhatsApp Status, from KSh 1,000."],
  "/rates": ["Prices — Tessy", "Fixed prices for websites, ad design, branding and marketing in Kenya: landing page KSh 15,000, business site KSh 30,000, custom build KSh 45,000."],
  "/about": ["About — Tessy", "One team for every poster and every line of code, all over Kenya."],
  "/contact": ["Contact — Tessy", "Email hello@tessy.co.ke or ask for a call. We reply within a working day."],
  "/order": ["Order — Tessy", "Pick a website, app or ad package and get a fixed price."],
  "/pay": ["Pay — Tessy", "Pay a deposit or invoice by M-Pesa or card."],
  "/login": ["Log in — Tessy", "Client area: your sites, renewal dates and invoices."],
  "/account": ["Account — Tessy", "Your sites, renewal dates and invoices."],
};
function usePageTitle(pathname) {
  useEffect(() => {
    const [title, desc] = TITLES[pathname] || TITLES[`/${pathname.split("/")[1]}`] || TITLES["/"];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://tessy.co.ke${pathname === "/" ? "/" : pathname}`);
  }, [pathname]);
}

/* The chat bubble, like a host's help desk: bottom right on every page.
   The chat itself lives in the client portal (portal.tessy.co.ke), so the
   bubble opens a small card that takes people there, chat already open. */
const PORTAL = "https://portal.tessy.co.ke";

function ChatBubble() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);
  return (
    <div className="bubble" ref={box}>
      {open && (
        <div className="bubble-card" role="dialog" aria-label="Chat with Tessy">
          <p className="bubble-h">
            Chat with us<span className="dot">.</span>
          </p>
          <p className="bubble-p">A quote, your project, a payment or any question. We answer right in the chat.</p>
          <a className="bubble-go" href={`${PORTAL}/dashboard?chat=1`}>
            Open the chat <span aria-hidden="true">→</span>
          </a>
          <a className="bubble-alt" href={`${PORTAL}/signup`}>
            New here? Make a free account
          </a>
          <p className="bubble-mail">
            Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
      )}
      <button type="button" className="bubble-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? "Close chat" : "Chat with Tessy"}>
        {open ? (
          <svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v9a2.5 2.5 0 01-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V17A2.5 2.5 0 014 14.5v-9z" fill="currentColor" />
          </svg>
        )}
      </button>
    </div>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  const showFab = useScrolledPast(700);
  usePageTitle(pathname);
  useRevealAll();

  /* New page starts at the top; a #hash lands on its section, gliding
     there when it is on the page already open. */
  const lastPath = useRef(pathname);
  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    const el = hash && document.getElementById(hash.slice(1));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el)
      el.scrollIntoView({ behavior: samePage && !calm ? "smooth" : "auto" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="site">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-wait" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Link to="/order" className={`fab ${showFab ? "is-on" : ""}`} tabIndex={showFab ? undefined : -1}>
        Start a project <span aria-hidden="true">→</span>
      </Link>
      <CookieNote />
      <ChatBubble />
    </div>
  );
}
