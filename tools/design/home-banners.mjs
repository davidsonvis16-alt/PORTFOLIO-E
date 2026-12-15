/* Tessy's own offer banners for the top of the home page: designed ads with
   the price in the picture, showing real work (site screenshots, our logos
   and posters). Wide for computers, square for phones.
   Run: node tools/design/home-banners.mjs → public/home/<key>-{wide,square}.jpg */
import { spawn } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "../..");
const pub = (p) => `file://${join(ROOT, "public", p)}`;
const FONTS = "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..900&display=block";
const PINK = "#e0479e";
const sh = "box-shadow:0 1px 2px rgba(0,0,0,.1),0 24px 50px -20px rgba(0,0,0,.4)";
const browser = (img, w) => `<div style="width:${w}px;background:#fff;${sh};border:1px solid #e6e6e6"><div style="height:${w * 0.035}px;background:#f1f1f1;display:flex;align-items:center;gap:${w * 0.008}px;padding-left:${w * 0.015}px">${`<i style="width:${w * 0.009}px;height:${w * 0.009}px;border-radius:9px;background:#d4d4d4;display:block"></i>`.repeat(3)}</div><img src="${pub(img)}" style="display:block;width:100%"></div>`;

const BANNERS = [
  {
    key: "sites", bg: "#ffffff", ink: "#000", kicker: "Websites", title: "Your business,<br>online.", price: "From KSh 30,000", sub: "Menu, shop or bookings, with M-Pesa built in. We host it.", cta: "See the sites",
    art: (W) => W ? `<div style="position:relative;width:760px;height:600px"><div style="position:absolute;left:40px;top:90px">${browser("/work/bakemart.jpg", 660)}</div><img src="${pub("/work/m/bakemart.jpg")}" style="position:absolute;right:30px;top:200px;width:170px;${sh};border:6px solid #000"></div>`
      : `<div style="height:100%;display:flex;align-items:center;justify-content:center">${browser("/work/bakemart.jpg", 600)}</div>`,
  },
  {
    key: "landing", bg: PINK, ink: "#000", kicker: "Until 31 December", title: "One page.<br>One offer.", price: "KSh 15,000", was: "18,000", sub: "One page that sells one thing, with M-Pesa built in.", cta: "Get yours",
    art: (W) => W ? `<div style="position:relative;width:760px;height:600px"><div style="position:absolute;left:30px;top:100px">${browser("/work/aspire.jpg", 680)}</div></div>`
      : `<div style="height:100%;display:flex;align-items:center;justify-content:center">${browser("/work/aspire.jpg", 600)}</div>`,
  },
  {
    key: "logos", bg: "#000", ink: "#fff", kicker: "Design & branding", title: "Logos that<br>look like you.", price: "From KSh 3,500", sub: "In colour, black and white, and as an app icon.", cta: "See the logos",
    art: (W) => {
      const n = [4, 5, 6, 7, 8, 9];
      const s = W ? 220 : 196;
      return `<div style="height:100%;display:flex;align-items:center;justify-content:center"><div style="display:grid;grid-template-columns:repeat(3,${s}px);gap:12px">${n.map((i) => `<img src="${pub(`/work/design/logo-${i}.jpg`)}" style="width:${s}px;height:${s}px;display:block">`).join("")}</div></div>`;
    },
  },
  {
    key: "ads", bg: "#f4f4f0", ink: "#000", kicker: "Ads", title: "Posters people<br>stop for.", price: "From KSh 1,000", sub: "For Instagram, TikTok, Facebook and WhatsApp Status.", cta: "See the ads",
    art: (W) => {
      const p = ["/ads/stage46/03-family-feast.webp", "/ads/glow/04-knotless-braids.webp", "/ads/slice/03-weekend-deal.webp"];
      const w = W ? 250 : 240;
      return `<div style="height:100%;display:flex;align-items:center;justify-content:center;gap:16px">${p.map((x, i) => `<img src="${pub(x)}" style="width:${w}px;height:${w * 1.25}px;object-fit:cover;${sh};transform:rotate(${[-3, 0, 3][i]}deg) translateY(${[14, -10, 14][i]}px)">`).join("")}</div>`;
    },
  },
];

const text = (b, big) => `
  <div></div>
  <div>
    <div style="font:700 ${big ? 18 : 18}px Inter;letter-spacing:.14em;text-transform:uppercase;opacity:.7">${b.kicker}</div>
    <div style="font:900 ${big ? 92 : 72}px/0.95 Inter;letter-spacing:-.05em;margin-top:12px">${b.title.replace(/\.(?=<|$)/g, `<span style="color:${b.bg === PINK ? "#fff" : PINK}">.</span>`)}</div>
    <div style="display:flex;align-items:baseline;gap:16px;margin-top:${big ? 24 : 14}px"><span style="font:900 ${big ? 44 : 38}px Inter;letter-spacing:-.03em">${b.price}</span>${b.was ? `<s style="font:500 26px Inter;opacity:.6">${b.was}</s>` : ""}</div>
    <div style="font:400 ${big ? 20 : 22}px/1.45 Inter;max-width:520px;margin-top:10px;opacity:.75">${b.sub}</div>
  </div>
  <div><span style="display:inline-block;background:${b.ink};color:${b.bg};font:700 18px Inter;padding:16px 28px;border-radius:999px">${b.cta} →</span></div>`;

const wide = (b) => `<div style="width:1600px;height:600px;display:flex;background:${b.bg};color:${b.ink};overflow:hidden"><div style="flex:1;padding:48px 0 48px 72px;display:flex;flex-direction:column;justify-content:space-between">${text(b, true)}</div><div style="width:780px">${b.art(true)}</div></div>`;
const square = (b) => `<div style="width:900px;height:900px;display:flex;flex-direction:column;background:${b.bg};color:${b.ink};overflow:hidden"><div style="height:440px;padding:28px 40px 0;overflow:hidden;flex:none">${b.art(false)}</div><div style="flex:1;padding:8px 56px 44px;display:flex;flex-direction:column;justify-content:space-between">${text(b, false)}</div></div>`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pw = join(homedir(), ".cache/ms-playwright");
const CHROME = join(pw, readdirSync(pw).filter((d) => d.startsWith("chromium-")).sort().pop(), "chrome-linux64/chrome");
const port = 9100 + Math.floor(Math.random() * 200);
const chrome = spawn(CHROME, ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
await sleep(2000);
const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

const out = join(ROOT, "public/home");
const tmp = join(tmpdir(), "tessy-home-banners");
mkdirSync(out, { recursive: true });
mkdirSync(tmp, { recursive: true });
for (const b of BANNERS) {
  for (const [kind, make, w, h] of [["wide", wide, 1600, 600], ["square", square, 900, 900]]) {
    await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    const html = join(tmp, `${b.key}-${kind}.html`);
    writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>*{margin:0;padding:0;box-sizing:border-box}body{-webkit-font-smoothing:antialiased}</style></head><body>${make(b)}</body></html>`);
    await send("Page.navigate", { url: `file://${html}` });
    await sleep(500);
    await send("Runtime.evaluate", { awaitPromise: true, expression: `(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode().catch(()=>0)));await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))})()` });
    const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 84 });
    writeFileSync(join(out, `${b.key}-${kind}.jpg`), Buffer.from(shot.data, "base64"));
    console.log("✓", b.key, kind);
  }
}
ws.close();
chrome.kill();
