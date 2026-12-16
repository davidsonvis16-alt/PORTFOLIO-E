/* Email examples: real 600px marketing emails for our demo businesses, built
   from each site's own photos and prices, rendered to tall JPGs in
   public/work/emails/.  Run: node tools/design/emails.mjs [key] */
import { spawn } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

const H = homedir();
const OUT = join(process.cwd(), "public/work/emails");
const f = (p) => `file://${join(H, p)}`;
const ks = (n) => "KSh " + n.toLocaleString("en-KE");
const fonts = (q) => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${q}&display=block">`;
const page = (head, body, bg = "#eeeeee") => `<!doctype html><html><head><meta charset="utf-8">${head}<style>
*{box-sizing:border-box;margin:0;padding:0}body{background:${bg};width:600px}img{display:block;width:100%}
.e{width:600px;margin:0 auto;overflow:hidden}a{color:inherit;text-decoration:none}
</style></head><body><div class="e">${body}</div></body></html>`;

/* ---------- Maison Kiatu: new pairs in ---------- */
function kiatu() {
  const P = "Projects/THRIFTS254/public/images/products/";
  const pairs = [
    ["aj4-seafoam-1", "Air Jordan 4 Retro", "Seafoam · EU 39 · 10/10", 8500],
    ["dunk-grey-fog-1", "Nike Dunk Low", "Grey Fog · EU 38 · 10/10", 6200],
    ["samba-og-white-1", "adidas Samba OG", "Cloud White · EU 41 · 9/10", 5800],
    ["nb1906r-silver-1", "New Balance 1906R", "Silver · EU 42 · 9/10", 6800],
  ];
  return page(fonts("family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Inter:wght@400;500;600"), `
  <div style="background:#efebe4;font-family:Inter;color:#1b1a17">
    <div style="background:#1b1a17;color:#efebe4;text-align:center;font-size:10px;letter-spacing:.2em;padding:9px">KILIMANI, NAIROBI · PAY WITH M-PESA</div>
    <div style="text-align:center;padding:26px 0 20px;font:400 26px 'Bodoni Moda';letter-spacing:.18em">MAISON KIATU</div>
    <div style="padding:0 28px"><img src="${f(P + "aj1-bloodline-1.jpg")}" style="aspect-ratio:1/1;object-fit:cover"></div>
    <div style="padding:30px 40px 8px;text-align:center">
      <div style="font-size:10px;letter-spacing:.24em;color:#6b665d">JUST IN · 5 PAIRS</div>
      <div style="font:400 44px/1.05 'Bodoni Moda';margin-top:12px">New on <i>the rack.</i></div>
      <p style="font-size:14px;line-height:1.6;color:#55514a;margin:14px auto 0;max-width:420px">One of each. Cleaned, graded out of 10 and priced for what it is. When a pair is gone, it's gone.</p>
      <a style="display:inline-block;margin-top:22px;background:#1b1a17;color:#efebe4;font-size:11px;letter-spacing:.2em;padding:15px 30px">SHOP THE RACK</a>
    </div>
    <div style="padding:30px 28px 10px;display:grid;grid-template-columns:1fr 1fr;gap:14px">
      ${pairs.map(([im, n, d, p]) => `<div><img src="${f(P + im + ".jpg")}" style="aspect-ratio:4/5;object-fit:cover;background:#fff">
      <div style="font-size:13px;font-weight:600;margin-top:10px">${n}</div><div style="font-size:11.5px;color:#6b665d;margin-top:2px">${d}</div>
      <div style="font:400 17px 'Bodoni Moda';margin-top:6px">${ks(p)}</div></div>`).join("")}
    </div>
    <div style="margin:26px 28px 0;border-top:1px solid #cfc9bf;padding:22px 0;display:grid;grid-template-columns:1fr 1fr 1fr;text-align:center;font-size:11.5px;color:#55514a">
      <div><b style="display:block;color:#1b1a17;font-weight:600">Graded out of 10</b>Wear described plainly</div>
      <div><b style="display:block;color:#1b1a17;font-weight:600">Cleaned first</b>Before it goes up</div>
      <div><b style="display:block;color:#1b1a17;font-weight:600">M-Pesa or card</b>Pick up or delivery</div>
    </div>
    <div style="background:#1b1a17;color:#9a958c;text-align:center;font-size:10.5px;line-height:1.7;padding:24px">Maison Kiatu · Kilimani, Nairobi<br>You're getting this because you joined the list. <u>Unsubscribe</u></div>
  </div>`, "#efebe4");
}

/* ---------- Jave: this weekend at the grill ---------- */
function jave() {
  const J = "HOTEL/jave-react/public/img/";
  const dishes = [["brisket", "Smoked beef brisket", 2900], ["ribs", "Sticky beef short ribs", 3200], ["wings", "Hot honey wings", 1300], ["smash-burger", "Jave smash burger", 1650]];
  return page(fonts("family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400&family=Inter:wght@400;500;600"), `
  <div style="background:#0a0a0a;color:#f2f2f2;font-family:Inter">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:22px 30px">
      <span style="font:italic 500 28px Fraunces">Jave.</span><span style="font-size:10px;letter-spacing:.2em;color:#a3a3a3">RESTAURANT &amp; GRILL · NAIROBI</span>
    </div>
    <img src="${f(J + "photo/hero-steak.jpg")}" style="height:360px;object-fit:cover">
    <div style="padding:34px 30px 10px">
      <div style="font-size:10px;letter-spacing:.24em;color:#a3a3a3">THIS WEEKEND</div>
      <div style="font:400 46px/1 Fraunces;margin-top:12px;letter-spacing:-.02em">The brisket is <i>back on.</i></div>
      <p style="font-size:14.5px;line-height:1.6;color:#bdbdbd;margin-top:14px;max-width:470px">Twelve hours over oak, sliced to order. Friday to Sunday until it runs out, so book or order early.</p>
      <div style="display:flex;gap:10px;margin-top:22px">
        <a style="background:#fff;color:#0a0a0a;border-radius:99px;font-size:11px;font-weight:600;letter-spacing:.14em;padding:14px 24px">ORDER FOR DELIVERY →</a>
        <a style="border:1px solid #444;border-radius:99px;font-size:11px;font-weight:600;letter-spacing:.14em;padding:14px 24px">BOOK A TABLE</a>
      </div>
    </div>
    <div style="background:#f2f2f2;color:#111;margin-top:34px;padding:30px">
      <div style="font:500 24px Fraunces">On the menu</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px">
        ${dishes.map(([c, n, p]) => `<div style="background:#fff;border-radius:16px;padding:14px"><img src="${f(J + "cut/" + c + ".webp")}" style="height:130px;object-fit:contain">
        <div style="font:500 16px Fraunces;margin-top:8px">${n}</div><div style="font-size:12.5px;color:#666;margin-top:2px">${ks(p)}</div></div>`).join("")}
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr">
      <img src="${f(J + "photo/dining-room.jpg")}" style="height:220px;object-fit:cover"><img src="${f(J + "photo/cheers.jpg")}" style="height:220px;object-fit:cover">
    </div>
    <div style="padding:26px 30px;font-size:10.5px;line-height:1.8;color:#8a8a8a;text-align:center">Jave Restaurant &amp; Grill · Westlands, Nairobi · Mon–Thu 11–23 · Fri–Sat 11–01 · Sun 12–22<br><u>Unsubscribe</u></div>
  </div>`, "#0a0a0a");
}

/* ---------- Kijani Kafe: happy hour ---------- */
function kijani() {
  const K = "kijani-cafe/public/";
  const drinks = [["images/food/mojito.jpg", "Mojito", 800], ["images/food/tom-collins.jpg", "Tom Collins", 750], ["images/food/sangria.jpg", "Sangria", 500]];
  const bites = [["images/food/loaded-fries.jpg", "Loaded Fries", 1000], ["images/food/sticky-fingers.jpg", "Sticky Fingers", 600], ["images/food/nachos.jpg", "Nachos & Cheese", 400]];
  const card = ([im, n, p]) => `<div><img src="${f(K + im)}" style="aspect-ratio:1/1;object-fit:cover;border-radius:14px"><div style="font-weight:700;font-size:14px;margin-top:8px">${n}</div>${p ? `<div style="font-size:12.5px;color:#1f5133;font-weight:700">${ks(p)}</div>` : ""}</div>`;
  return page(fonts("family=Bebas+Neue&family=Inter:wght@400;500;700;800"), `
  <div style="background:#f6f3ea;font-family:Inter;color:#14241a">
    <div style="background:#123d27;color:#e9f5c9;display:flex;justify-content:space-between;align-items:center;padding:16px 26px">
      <span style="font:400 30px 'Bebas Neue';letter-spacing:.02em">KIJANI KAFE</span><span style="font-size:11px;font-weight:700">MILIMANI · NAKURU</span>
    </div>
    <div style="position:relative"><img src="${f(K + "images/food/mojito.jpg")}" style="height:380px;object-fit:cover">
      <div style="position:absolute;left:24px;bottom:24px;background:#d7f264;color:#123d27;padding:16px 20px;border-radius:14px">
        <div style="font:400 54px/0.9 'Bebas Neue'">HAPPY HOUR</div><div style="font-weight:800;font-size:13px;margin-top:4px">MON – FRI · 5PM – 7PM</div>
      </div></div>
    <div style="padding:30px 26px 6px">
      <p style="font-size:15px;line-height:1.6">Kocktails, beer and cider in the garden after work. Grab a table on the lawn, we'll bring the snacks.</p>
      <a style="display:inline-block;margin-top:18px;background:#123d27;color:#fff;border-radius:99px;font-weight:800;font-size:13px;padding:14px 26px">See the bar menu →</a>
    </div>
    <div style="padding:26px 26px 0"><div style="font:400 28px 'Bebas Neue'">FROM THE BAR</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:10px">${drinks.map(card).join("")}</div></div>
    <div style="padding:26px 26px 0"><div style="font:400 28px 'Bebas Neue'">TO SHARE</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:10px">${bites.map(card).join("")}</div></div>
    <img src="${f(K + "exterior-lawn-outdoor-seating.jpeg")}" style="height:230px;object-fit:cover;margin-top:30px">
    <div style="background:#123d27;color:#bcd3c3;font-size:11px;line-height:1.8;text-align:center;padding:22px">Kijani Kafe · Menengai Drive, Milimani, Nakuru<br>Please drink responsibly. Over 18s only. <u>Unsubscribe</u></div>
  </div>`, "#f6f3ea");
}

/* ---------- Petal: flowers for the weekend ---------- */
function petal() {
  const F = "Florist/images/";
  const b = [["p-noir", "The Noir", "24 red roses, black wrap", 4500], ["p-sunrise", "The Sunrise", "Gerbera, roses & mums", 3800], ["p-purewhite", "Pure White", "Lilies & lisianthus, vase", 4200], ["p-blush", "Blush Dreams", "30 pink roses, hand-tied", 3500]];
  return page(fonts("family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600"), `
  <div style="background:#f5efe6;font-family:Inter;color:#2b1d17">
    <div style="text-align:center;padding:24px 0 6px;font:400 34px 'Instrument Serif'">Petal</div>
    <div style="text-align:center;font-size:10.5px;letter-spacing:.18em;color:#8b6f62;padding-bottom:22px">A SMALL FLOWER STUDIO IN WESTLANDS</div>
    <img src="${f(F + "hero.jpg")}" style="height:400px;object-fit:cover">
    <div style="padding:32px 40px 6px;text-align:center">
      <div style="font:400 46px/1.02 'Instrument Serif'">Someone deserves<br><i style="color:#9c3f2e">flowers today.</i></div>
      <p style="font-size:14px;line-height:1.6;color:#6b5a52;margin:14px auto 0;max-width:400px">Made to order the morning they go out. Same-day delivery across Nairobi.</p>
      <a style="display:inline-block;margin-top:20px;background:#2b1d17;color:#f5efe6;border-radius:4px;font-size:13px;font-weight:600;padding:14px 28px">Send a bouquet</a>
    </div>
    <div style="padding:30px 26px 0;display:grid;grid-template-columns:1fr 1fr;gap:16px">
      ${b.map(([im, n, d, p]) => `<div><img src="${f(F + im + ".jpg")}" style="aspect-ratio:4/5;object-fit:cover">
      <div style="display:flex;justify-content:space-between;margin-top:10px"><span style="font:400 21px 'Instrument Serif'">${n}</span><span style="font-size:12.5px;font-weight:600">${ks(p)}</span></div>
      <div style="font-size:12px;color:#8b6f62">${d}</div></div>`).join("")}
    </div>
    <div style="margin:30px 26px 0;background:#e9dccb;padding:22px;display:flex;gap:18px;align-items:center">
      <img src="${f(F + "subscription.jpg")}" style="width:120px;height:120px;object-fit:cover">
      <div><div style="font:400 24px 'Instrument Serif'">Flowers every week</div><p style="font-size:13px;color:#6b5a52;margin-top:4px">A fresh bunch on your table every week. Pause or cancel any time.</p></div>
    </div>
    <div style="text-align:center;font-size:10.5px;line-height:1.8;color:#8b6f62;padding:26px">Petal · Westlands, Nairobi · <u>Unsubscribe</u></div>
  </div>`, "#f5efe6");
}

/* ---------- Eden: iPhone 16 Pro in stock ---------- */
function eden() {
  const E = "Phones/public/products/iphone-16-pro/";
  const cols = [["natural", "Natural"], ["desert", "Desert"], ["white", "White"], ["black", "Black"]];
  return page(fonts("family=Inter:wght@400;500;600;700"), `
  <div style="background:#fff;font-family:Inter;color:#1d1d1f;text-align:center">
    <div style="padding:22px 0;font-weight:700;letter-spacing:.2em;font-size:15px;border-bottom:1px solid #eee">EDEN</div>
    <div style="padding:40px 30px 0">
      <div style="font-size:13px;color:#bf4800;font-weight:600">In stock in Nairobi</div>
      <div style="font-weight:700;font-size:44px;letter-spacing:-.03em;margin-top:6px">iPhone 16 Pro</div>
      <p style="font-size:17px;color:#444;margin-top:8px">Titanium. Sealed in the box. In your hands today.</p>
      <p style="font-size:13px;color:#6e6e73;margin-top:10px">From ${ks(149999)} or ${ks(12500)}/mo over 12 months</p>
      <div style="margin-top:18px;display:flex;gap:10px;justify-content:center">
        <a style="background:#0071e3;color:#fff;border-radius:99px;font-size:14px;padding:11px 22px">Buy</a>
        <a style="border:1px solid #0071e3;color:#0071e3;border-radius:99px;font-size:14px;padding:10px 22px">Trade in your phone</a>
      </div>
    </div>
    <div style="background:#f5f5f7;margin:34px 0 0;padding:30px 20px 24px">
      <img src="${f("Phones/public/hero/iphone-16-pro-lineup.webp")}" style="max-height:300px;object-fit:contain">
    </div>
    <div style="padding:30px 26px 0"><div style="font-weight:700;font-size:22px;letter-spacing:-.02em">Four finishes</div>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px">
        ${cols.map(([c, n]) => `<div style="background:#f5f5f7;border-radius:14px;padding:12px 8px"><img src="${f(E + c + "-front.webp")}" style="height:120px;object-fit:contain"><div style="font-size:12px;margin-top:6px">${n}</div></div>`).join("")}
      </div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;padding:30px 26px;font-size:12px;color:#444">
      <div><b style="display:block;color:#1d1d1f">Same-day delivery</b>Across Nairobi before 3pm</div>
      <div><b style="display:block;color:#1d1d1f">12-month warranty</b>On every new phone</div>
      <div><b style="display:block;color:#1d1d1f">Pay your way</b>M-Pesa, card or Lipa Mdogo</div>
    </div>
    <div style="background:#f5f5f7;font-size:11px;color:#6e6e73;line-height:1.8;padding:22px">Eden · Nairobi · Prices include VAT · <u>Unsubscribe</u></div>
  </div>`, "#fff");
}

/* ---------- Kahawa & Crumb: welcome code ---------- */
function kahawa() {
  const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
  const deals = [[u("1495474472287-4d71bcdd2085", 500), "Morning Ritual", "Coffee + butter croissant", 420, "#d9f03c"], [u("1550547660-d9450f859349", 500), "Smash Meal Deal", "Burger, fries + shake", 1170, "#e2421a"], [u("1562967914-608f82629710", 500), "Family Feast", "8pc bucket, fries + OJ", 2190, "#111"]];
  return page(fonts("family=Anton&family=Inter:wght@400;600;800"), `
  <div style="background:#f4f2ee;font-family:Inter;color:#111">
    <div style="background:#111;color:#fff;display:flex;justify-content:space-between;align-items:center;padding:16px 26px">
      <span style="font:400 26px Anton;letter-spacing:.01em">KAHAWA <span style="color:#e2421a">&amp;</span> CRUMB</span><span style="font-size:11px;font-weight:800">ORDER ONLINE</span>
    </div>
    <div style="background:#e2421a;color:#fff;padding:34px 26px 0;position:relative;overflow:hidden">
      <div style="font-size:12px;font-weight:800;letter-spacing:.16em;color:#d9f03c">WELCOME TO THE CREW</div>
      <div style="font:400 64px/0.95 Anton;margin-top:8px">20% OFF<br>YOUR FIRST ORDER</div>
      <div style="display:inline-block;margin-top:18px;border:2px dashed #fff;padding:10px 18px;font:400 26px Anton;letter-spacing:.08em">KARIBU20</div>
      <img src="${u("1568901346375-23c9450c58cd", 900)}" style="margin-top:24px;height:300px;object-fit:cover;border-radius:16px 16px 0 0">
    </div>
    <div style="padding:26px"><a style="display:block;text-align:center;background:#111;color:#fff;border-radius:99px;font-weight:800;font-size:14px;letter-spacing:.08em;padding:16px">ORDER NOW →</a>
      <p style="font-size:12px;color:#666;text-align:center;margin-top:10px">Delivery in 25–35 min, or pick up in about 15.</p></div>
    <div style="padding:0 26px"><div style="font:400 30px Anton">DEALS</div>
      ${deals.map(([im, n, d, p, c]) => `<div style="display:grid;grid-template-columns:1fr 150px;background:${c};color:${c === "#d9f03c" ? "#111" : "#fff"};border-radius:16px;overflow:hidden;margin-top:12px">
        <div style="padding:18px"><div style="font:400 26px Anton">${n.toUpperCase()}</div><div style="font-size:13px;opacity:.8">${d}</div><div style="font-weight:800;font-size:16px;margin-top:12px">${ks(p)}</div></div>
        <img src="${im}" style="height:130px;object-fit:cover"></div>`).join("")}
    </div>
    <div style="margin:26px;background:#d9f03c;border-radius:16px;padding:20px;display:flex;justify-content:space-between;align-items:center">
      <div><div style="font:400 22px Anton">CRUMBS REWARDS</div><div style="font-size:12.5px">1 Crumb for every KSh 10. 500 Crumbs is a free coffee.</div></div>
    </div>
    <div style="background:#111;color:#999;font-size:10.5px;line-height:1.8;text-align:center;padding:22px">Kahawa &amp; Crumb · Nairobi &amp; Mombasa · New customers only, one use per account<br><u>Unsubscribe</u></div>
  </div>`, "#f4f2ee");
}

export const EMAILS = { kiatu, jave, kijani, petal, eden, kahawa };

/* ---------- render (Chromium over DevTools, full height) ---------- */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pw = join(H, ".cache/ms-playwright");
const CHROME = join(pw, readdirSync(pw).filter((d) => d.startsWith("chromium-")).sort().pop(), "chrome-linux64/chrome");
const only = process.argv[2];
mkdirSync(OUT, { recursive: true });
const tmp = join(tmpdir(), "tessy-emails");
mkdirSync(tmp, { recursive: true });
const port = 9500 + Math.floor(Math.random() * 200);
const chrome = spawn(CHROME, ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
await sleep(2000);
const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result ?? { error: m.error }); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Emulation.setDeviceMetricsOverride", { width: 600, height: 1000, deviceScaleFactor: 1.5, mobile: false });
for (const [key, make] of Object.entries(EMAILS)) {
  if (only && only !== key) continue;
  const html = join(tmp, `${key}.html`);
  writeFileSync(html, make());
  await send("Page.navigate", { url: `file://${html}` });
  await sleep(800);
  const r = await send("Runtime.evaluate", { awaitPromise: true, returnByValue: true, expression: `(async () => { await document.fonts.ready; await Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))); await new Promise((r) => setTimeout(r, 300)); return document.querySelector('.e').getBoundingClientRect().height; })()` });
  const h = Math.ceil(r.result.value);
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 82, captureBeyondViewport: true, clip: { x: 0, y: 0, width: 600, height: h, scale: 1 } });
  writeFileSync(join(OUT, `${key}.jpg`), Buffer.from(shot.data, "base64"));
  console.log("✓", key, h + "px");
}
ws.close();
chrome.kill();
