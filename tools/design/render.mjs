/* Design examples for the Work page's "View" pages: three per design
   service, each a square on a plain Tessy colour with the piece laid flat.
   Run: node tools/design/render.mjs [service]  →  public/work/design/<service>-<n>.jpg
   Needs Chromium (Playwright's) and Pillow. */
import { spawn } from "node:child_process";
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { B, ph } from "./brands.mjs";

const OUT = resolve(import.meta.dirname, "../../public/work/design");
const S = 1200;
const T = { white: "#ffffff", soft: "#f4f4f0", pink: "#e0479e", black: "#000000" };
const shadow = "box-shadow:0 1px 2px rgba(0,0,0,.10),0 24px 48px -18px rgba(0,0,0,.35)";
const FONTS = "https://fonts.googleapis.com/css2?family=Anton&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Caveat:wght@600&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;600;800&family=Space+Mono:wght@400;700&display=block";

const page = (bg, body) => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}">
<style>*{box-sizing:border-box;margin:0;padding:0}body{width:${S}px;height:${S}px;overflow:hidden;background:${bg};font-family:Inter,sans-serif;-webkit-font-smoothing:antialiased;position:relative}
.a{position:absolute}.f{display:flex}.c{flex-direction:column}.mono{font-family:'Space Mono',monospace}</style></head><body>${body}</body></html>`;

/* ---------- logo ---------- */
function logoSheet(k) {
  const b = B[k];
  const cell = (bg, inner, extra = "") => `<div class="f" style="width:600px;height:600px;background:${bg};align-items:center;justify-content:center;${extra}">${inner}</div>`;
  const dark = k === "gymm" || k === "peeza";
  return page(T.white, `<div class="f" style="flex-wrap:wrap">
    ${cell(b.paper, b.logo(undefined))}
    ${cell(dark ? "#fff" : "#fff", k === "gymm" ? b.logo(80, "#000", "#000") : k === "peeza" ? b.logo(92, "#000", "#000") : b.logo(undefined, "#000", "#000"), "border-left:1px solid #eee;border-bottom:1px solid #eee")}
    ${cell(b.ink === "#FFFFFF" || dark ? b.pop : b.ink, k === "bella" ? b.logo(118, "#fff", "#F5A9C0") : k === "kinyozi" ? b.logo(88, "#fff") : k === "haven" ? b.logo(112, "#fff") : k === "chew" ? b.logo(72, "#fff", "#FFB81C") : b.logo(undefined, "#fff", "#000"))}
    ${cell(T.soft, `<div class="f" style="width:220px;height:220px;background:${b.paper};align-items:center;justify-content:center;${shadow}">${b.mark(110)}</div>`)}
  </div>`);
}


/* One logo, big, on its own colour. The three extra businesses exist only
   here: a water delivery, a school and a mini-mart. */
const EXTRA = {
  maji: {
    bg: "#1546FF", line: "Water delivery · Nairobi", lineInk: "#DDE8FF",
    art: `<div style="display:flex;align-items:center;gap:26px;color:#fff"><svg width="150" height="190" viewBox="0 0 60 76"><path d="M30 2 C30 2 4 34 4 50 a26 26 0 0 0 52 0 C56 34 30 2 30 2z" fill="#fff"/><path d="M10 52 q10 -8 20 0 t20 0" fill="none" stroke="#1546FF" stroke-width="5" stroke-linecap="round"/></svg><span style="font:800 190px/1 'Bricolage Grotesque';letter-spacing:-.06em">maji<span style="color:#7FD1FF">.</span></span></div>`,
  },
  tumaini: {
    bg: "#13235B", line: "A primary school in Machakos", lineInk: "#F2B705",
    art: `<div style="display:flex;flex-direction:column;align-items:center;gap:30px;color:#fff;text-align:center"><svg width="230" height="270" viewBox="0 0 100 118"><path d="M50 3 L94 16 V58 C94 86 74 104 50 115 C26 104 6 86 6 58 V16 Z" fill="#F2B705"/><path d="M50 10 L87 21 V58 C87 82 70 97 50 107 C30 97 13 82 13 58 V21 Z" fill="#13235B"/><path d="M26 62 Q38 56 50 62 Q62 56 74 62 V84 Q62 78 50 84 Q38 78 26 84 Z" fill="#fff"/><path d="M50 62 V84" stroke="#13235B" stroke-width="2"/><path d="M50 26 l4.2 9.6 10.4 .9 -7.9 6.9 2.4 10.2 -9.1 -5.5 -9.1 5.5 2.4 -10.2 -7.9 -6.9 10.4 -.9z" fill="#F2B705"/></svg><div><div style="font:400 92px/1 'Instrument Serif';letter-spacing:.08em">TUMAINI</div><div style="font:600 26px Inter;letter-spacing:.5em;margin-top:10px;color:#F2B705">ACADEMY</div></div></div>`,
  },
  duka: {
    bg: "#FFF4E0", line: "Mini-mart · open 6am to 11pm", lineInk: "#D6322B",
    art: `<div style="display:flex;flex-direction:column;align-items:center;color:#1F6E43"><div style="width:520px;height:90px;background:repeating-linear-gradient(90deg,#D6322B 0 65px,#fff 65px 130px);clip-path:polygon(0 0,100% 0,100% 70%,93.75% 100%,87.5% 70%,81.25% 100%,75% 70%,68.75% 100%,62.5% 70%,56.25% 100%,50% 70%,43.75% 100%,37.5% 70%,31.25% 100%,25% 70%,18.75% 100%,12.5% 70%,6.25% 100%,0 70%)"></div><div style="font:800 150px/1 'Bricolage Grotesque';letter-spacing:-.05em;margin-top:34px">duka</div><div style="font:italic 400 64px/1 'Instrument Serif';color:#D6322B;margin-top:4px">la Mama</div></div>`,
  },
};
function oneLogo(k) {
  const x = EXTRA[k];
  if (x) return page(x.bg, `<div class="f c" style="height:100%;align-items:center;justify-content:center;gap:60px">${x.art}<div class="mono" style="font-size:20px;letter-spacing:.12em;color:${x.lineInk}">${x.line.toUpperCase()}</div></div>`);
  const b = B[k];
  const big = { chew: b.logo(110), peeza: b.logo(190), kinyozi: b.logo(170), bella: b.logo(220), gymm: b.logo(150), haven: b.logo(210) }[k];
  return page(b.paper, `<div class="f c" style="height:100%;align-items:center;justify-content:center;gap:70px">${big}<div class="mono" style="font-size:20px;letter-spacing:.12em;color:${k === "gymm" || k === "peeza" ? b.pop : b.accent}">${b.line.toUpperCase()}</div></div>`);
}

/* ---------- brand kit ---------- */
function kit(k) {
  const b = B[k];
  const onInk = b.ink === "#FFFFFF" ? "#000" : "#fff";
  const sw = b.swatches.map(([n, hex], i) => `<div style="flex:1;height:300px;background:${hex};color:${i < 2 && hex !== "#FFFFFF" && hex !== b.paper ? "#fff" : "#000"};padding:18px;display:flex;flex-direction:column;justify-content:flex-end;${hex.toUpperCase() === "#FFFFFF" || hex === b.paper ? "border:1px solid #e5e5e5" : ""}"><b style="font-size:20px">${n}</b><span class="mono" style="font-size:15px">${hex}</span></div>`).join("");
  const headFont = b.head.includes("Serif") ? `italic 400 120px/1 ${b.head}` : `${b.head === "Anton" ? 400 : 800} 110px/1 ${b.head}`;
  return page(T.soft, `<div class="a" style="inset:60px;background:#fff;${shadow};padding:56px;display:flex;flex-direction:column;gap:40px">
    <div class="f" style="justify-content:space-between;align-items:flex-start"><div>${k === "gymm" ? b.logo(70, "#000") : b.logo(k === "chew" ? 56 : k === "bella" ? 96 : k === "haven" ? 92 : 72)}</div><div class="mono" style="font-size:14px;color:#666;text-align:right;line-height:1.6">BRAND KIT<br>${b.line.toUpperCase()}</div></div>
    <div class="f" style="gap:12px">${sw}</div>
    <div class="f" style="gap:40px;align-items:flex-end">
      <div style="flex:1;color:#000"><div style="font:${headFont}">Aa</div><div style="margin-top:14px;font-size:17px;color:#555">Headings · ${b.head.replace(/'/g, "")}<br>Body · Inter</div></div>
      <div style="width:230px;height:230px;${ph(k, 1)};position:relative"><div class="a" style="left:0;right:0;bottom:0;padding:14px;background:${b.ink === "#FFFFFF" ? "#000" : b.ink};color:${onInk === "#000" ? "#fff" : "#fff"};font:800 22px/1.1 Inter">New this week</div></div>
      <div style="width:230px;height:230px;background:${b.pop};padding:20px;display:flex;flex-direction:column;justify-content:space-between"><div style="font:${b.head === "Anton" ? 400 : 800} 46px/0.95 ${b.head.includes("Serif") ? "Inter" : b.head};color:#000">Open late.</div><div style="color:#000">${b.mark(40, "#000", "#000")}</div></div>
    </div>
  </div>`);
}

/* ---------- flyers ---------- */
function chewFlyer() {
  const b = B.chew;
  return page(T.pink, `<div class="a" style="left:260px;top:90px;width:680px;height:962px;background:${b.paper};${shadow};overflow:hidden">
    <div style="height:520px;${ph("chew", 5, "50% 55%")}"></div>
    <div style="padding:40px 48px">
      <div style="font:800 26px 'Bricolage Grotesque';color:${b.accent};letter-spacing:.06em">FAMILY FEAST</div>
      <div style="font:800 92px/.92 'Bricolage Grotesque';color:${b.ink};letter-spacing:-.04em;margin-top:8px">8 pieces,<br>chips, 2 sodas.</div>
      <div class="f" style="justify-content:space-between;align-items:flex-end;margin-top:26px">
        <div style="background:${b.pop};color:${b.ink};font:800 54px 'Bricolage Grotesque';padding:8px 22px">KSh 1,200</div>
        <div>${b.logo(34)}</div>
      </div>
    </div>
  </div>`);
}
function peezaTrifold() {
  const b = B.peeza;
  const panel = (inner, bg = b.paper) => `<div style="width:340px;height:640px;background:${bg};padding:30px;position:relative;overflow:hidden">${inner}</div>`;
  const items = [["Margherita", "950"], ["Pepperoni", "1,150"], ["Chicken tikka", "1,250"], ["Veggie", "1,000"], ["BBQ beef", "1,300"]];
  return page(T.black, `<div class="a f" style="left:90px;top:280px;${shadow}">
    ${panel(`<div style="height:300px;margin:-30px -30px 24px;${ph("peeza", 0)}"></div><div style="font:400 56px/1 Anton;color:${b.accent};text-transform:uppercase">Wood fired<br>since 6pm</div><p style="color:${b.ink};font-size:15px;line-height:1.5;margin-top:14px;opacity:.85">Dough rests 48 hours. The oven runs at 450°. Every pizza is 12 inches.</p>`)}
    ${panel(`<div style="font:400 44px Anton;color:${b.ink};text-transform:uppercase">The menu</div>${items.map(([n, p]) => `<div class="f" style="justify-content:space-between;border-bottom:1px dashed rgba(255,243,233,.3);padding:14px 0;color:${b.ink};font-size:19px"><span>${n}</span><b style="color:${b.accent}">${p}</b></div>`).join("")}<div style="margin-top:22px;height:200px;${ph("peeza", 4)}"></div>`, "#2A1710")}
    ${panel(`<div style="height:100%;margin:-30px;${ph("peeza", 5)};position:relative"><div class="a" style="left:30px;right:30px;bottom:30px">${b.logo(78)}<div style="color:${b.ink};font-size:15px;margin-top:10px">Westlands · open till 11pm</div></div></div>`)}
  </div>`);
}
function bellaPriceList() {
  const b = B.bella;
  const rows = [["Knotless braids", "from 2,500"], ["Silk press", "1,800"], ["Gel manicure", "1,000"], ["Lash lift & tint", "1,200"], ["Brow shape", "500"], ["Wash & set", "800"]];
  return page(T.soft, `<div class="a" style="left:240px;top:70px;width:720px;height:1018px;background:${b.paper};${shadow};padding:64px 64px">
    <div class="f" style="justify-content:space-between;align-items:center">${b.logo(80)}<span class="mono" style="font-size:13px;color:${b.accent}">PRICE LIST · KSH</span></div>
    <div style="height:300px;margin:36px 0;${ph("bella", 0, "50% 40%")}"></div>
    ${rows.map(([n, p]) => `<div class="f" style="justify-content:space-between;align-items:baseline;padding:15px 0;border-bottom:1px solid rgba(59,20,48,.18);color:${b.ink}"><span style="font:italic 400 34px 'Instrument Serif'">${n}</span><span style="font-size:19px;font-weight:600">${p}</span></div>`).join("")}
    <div style="margin-top:28px;font-size:15px;color:${b.ink}">Kilimani · Book on WhatsApp · Tue–Sun</div>
  </div>`);
}

/* ---------- company profile ---------- */
function havenProfile() {
  const b = B.haven;
  return page(T.white, `
    <div class="a" style="left:80px;top:150px;width:420px;height:594px;background:${b.ink};${shadow};padding:44px;display:flex;flex-direction:column;justify-content:space-between">
      <div>${b.logo(84, "#fff")}</div>
      <div><div style="font:italic 400 52px/1 'Instrument Serif';color:#fff">Company<br>profile</div><div class="mono" style="color:${b.pop};font-size:13px;margin-top:14px">2027 · NAIROBI</div></div>
    </div>
    <div class="a f" style="left:540px;top:150px;${shadow}">
      <div style="width:290px;height:410px;background:${b.paper};padding:28px">
        <div class="mono" style="font-size:11px;color:${b.accent}">02 · WHO WE ARE</div>
        <div style="font:italic 400 36px/1.05 'Instrument Serif';color:${b.ink};margin-top:12px">We walk every home before you see it.</div>
        <p style="font-size:12.5px;line-height:1.55;color:#333;margin-top:14px">Haven lists flats and houses to rent across Nairobi. Each one is visited, measured and photographed by us, so the photos are the real home.</p>
        <div class="f" style="gap:18px;margin-top:22px">${[["Areas", "6"], ["Viewing fee", "0"]].map(([k, v]) => `<div><div style="font:italic 400 44px 'Instrument Serif';color:${b.ink}">${v}</div><div class="mono" style="font-size:10px;color:#666">${k.toUpperCase()}</div></div>`).join("")}</div>
      </div>
      <div style="width:290px;height:410px;${ph("haven", 3)}"></div>
    </div>
    <div class="a f" style="left:540px;top:600px;gap:14px">${[4, 6, 1].map((n) => `<div style="width:186px;height:186px;${ph("haven", n)};${shadow}"></div>`).join("")}</div>
    <div class="a" style="left:80px;top:800px;width:1040px;border-top:2px solid #000;padding-top:18px;font-size:18px;color:#000">12 pages · print booklet and PDF</div>`);
}
function gymmProfile() {
  const b = B.gymm;
  return page(T.pink, `
    <div class="a" style="left:110px;top:120px;width:470px;height:665px;${ph("gymm", 0)};${shadow}"><div class="a" style="inset:0;background:linear-gradient(transparent 40%,rgba(0,0,0,.85))"></div><div class="a" style="left:36px;bottom:36px;right:36px">${b.logo(64)}<div style="font:400 64px/0.95 Anton;color:#fff;margin-top:18px;text-transform:uppercase">Train<br>with us.</div></div></div>
    <div class="a" style="left:620px;top:120px;width:470px;height:665px;background:#000;${shadow};padding:40px;color:#fff">
      <div class="mono" style="font-size:12px;color:${b.pop}">PRICES · 2027</div>
      ${[["Day pass", "500"], ["Month", "4,500"], ["3 months", "12,000"], ["Personal training ×4", "6,000"]].map(([n, p]) => `<div class="f" style="justify-content:space-between;padding:20px 0;border-bottom:1px solid #333;font-size:22px"><span>${n}</span><span style="font:400 30px Anton">${p}</span></div>`).join("")}
      <div class="f" style="gap:10px;margin-top:30px">${[3, 4].map((n) => `<div style="flex:1;height:170px;${ph("gymm", n)}"></div>`).join("")}</div>
    </div>`);
}
function kinyoziDeck() {
  const b = B.kinyozi;
  const slide = (top, inner, bg = "#fff") => `<div class="a" style="left:150px;top:${top}px;width:900px;height:300px;background:${bg};${shadow};overflow:hidden">${inner}</div>`;
  return page(T.soft, `
    ${slide(80, `<div class="f" style="height:100%"><div style="flex:1;padding:40px;display:flex;flex-direction:column;justify-content:space-between">${b.logo(64)}<div style="font:800 40px/1 'Bricolage Grotesque';color:${b.ink}">A second chair on Ngong Road.</div></div><div style="width:420px;${ph("kinyozi", 3)}"></div></div>`)}
    ${slide(450, `<div style="padding:40px;color:#fff"><div class="mono" style="font-size:12px;color:${b.pop}">THE PLAN</div><div class="f" style="gap:30px;margin-top:24px">${[["Chairs", "2 → 4"], ["Open", "7 days"], ["Walk-ins", "till 9pm"]].map(([k, v]) => `<div><div style="font:800 54px 'Bricolage Grotesque'">${v}</div><div style="font-size:16px;opacity:.7">${k}</div></div>`).join("")}</div></div>`, b.ink)}
    ${slide(820, `<div class="f" style="height:100%">${[0, 1, 4].map((n) => `<div style="flex:1;${ph("kinyozi", n)}"></div>`).join("")}</div>`)}`);
}

/* ---------- cards & stationery ---------- */
const card = (x, y, w, h, bg, inner, rot = 0) => `<div class="a" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};${shadow};transform:rotate(${rot}deg);overflow:hidden">${inner}</div>`;
function kinyoziCards() {
  const b = B.kinyozi;
  const pole = "repeating-linear-gradient(-45deg,#E63B2E 0 12px,#fff 12px 24px,#1D4ED8 24px 36px,#fff 36px 48px)";
  return page(T.white, `
    ${card(170, 230, 560, 320, b.ink, `<div class="f" style="height:100%;align-items:center;justify-content:center">${b.logo(92, "#fff")}</div>`, -4)}
    ${card(470, 600, 560, 320, "#fff", `<div style="height:14px;background:${pole}"></div><div style="padding:34px 38px;color:${b.ink}"><div style="font:800 34px 'Bricolage Grotesque'">Brian Otieno</div><div style="font-size:16px;color:#555">Head barber</div><div style="margin-top:46px;font-size:15px;line-height:1.7">Ngong Road, Nairobi<br>Walk-ins till 9pm · kinyozi.co.ke</div></div>`, 3)}`);
}
function havenStationery() {
  const b = B.haven;
  return page(T.soft, `
    ${card(120, 90, 620, 877, "#fff", `<div style="padding:60px 64px;height:100%;display:flex;flex-direction:column">${b.logo(64)}<div style="margin-top:70px;font-size:14px;color:#333;line-height:1.8"><b>To:</b> Wanjiku Mwangi<br>12 March 2027</div><div style="margin-top:30px;font:italic 400 30px 'Instrument Serif';color:${b.ink}">Your new home is ready.</div>${[1, 2, 3, 4, 5, 6].map((i) => `<div style="height:9px;background:#eee;margin-top:16px;width:${[100, 96, 99, 70, 94, 50][i - 1]}%"></div>`).join("")}<div style="margin-top:auto;border-top:1px solid ${b.ink};padding-top:14px;font-size:12px;color:#555" class="f"><span style="flex:1">haven · Homes to rent</span><span>Nairobi</span></div></div>`)}
    ${card(700, 640, 400, 230, b.ink, `<div class="f" style="height:100%;align-items:center;justify-content:center">${b.logo(70, "#fff")}</div>`, -3)}
    ${card(680, 360, 400, 230, b.paper, `<div style="padding:30px;color:${b.ink}"><div style="font:italic 400 36px 'Instrument Serif'">Achieng Odhiambo</div><div style="font-size:14px;color:#555">Lettings</div><div style="margin-top:44px;font-size:13px;line-height:1.7">Kileleshwa, Nairobi<br>haven.co.ke</div></div>`, 2)}`);
}
function bellaCards() {
  const b = B.bella;
  return page(T.pink, `
    ${card(150, 170, 500, 290, b.paper, `<div class="f" style="height:100%;align-items:center;justify-content:center">${b.logo(110)}</div>`, -3)}
    ${card(560, 260, 500, 290, b.ink, `<div style="padding:34px;color:#fff"><div style="font:italic 400 40px 'Instrument Serif'">Faith Wambui</div><div style="font-size:15px;color:${b.pop}">Nails & lashes</div><div style="margin-top:56px;font-size:14px;line-height:1.7;opacity:.9">Kilimani, Nairobi · Tue–Sun<br>Book on WhatsApp</div></div>`, 4)}
    ${card(180, 690, 840, 330, "#fff", `<div style="padding:34px 40px;font-size:15px;color:#222"><div style="color:#999;font-size:13px">Email signature</div><p style="margin-top:16px">Thanks, see you on Saturday.</p><div class="f" style="gap:22px;align-items:center;margin-top:30px;border-top:1px solid #eee;padding-top:24px"><div style="width:84px;height:84px;border-radius:999px;${ph("bella", 3, "50% 30%")}"></div><div><div style="font:italic 400 30px 'Instrument Serif';color:${b.ink}">Faith Wambui</div><div style="color:${b.accent}">Bella · Kilimani</div></div><div style="margin-left:auto">${b.mark(64)}</div></div></div>`)}`);
}

/* ---------- packaging ---------- */
function chewPack() {
  const b = B.chew;
  return page(T.white, `
    <div class="a" style="left:120px;top:300px;width:440px;height:640px;background:${b.accent};${shadow};clip-path:polygon(6% 0,94% 0,100% 100%,0 100%)"><div class="f c" style="height:100%;align-items:center;justify-content:center;gap:24px">${b.logo(60, "#fff", "#FFB81C")}<div style="color:#fff;font-size:18px">Fried chicken · Nairobi</div></div></div>
    <div class="a" style="left:620px;top:420px;width:460px;height:300px;background:${b.paper};${shadow};padding:30px"><div class="f" style="justify-content:space-between">${b.logo(40)}<span class="mono" style="font-size:12px;color:${b.accent}">BOX · 8 PCS</span></div><div style="font:800 60px/1 'Bricolage Grotesque';color:${b.ink};margin-top:40px">Hot. Don't<br>tilt me.</div></div>
    <div class="a f" style="left:700px;top:790px;width:200px;height:200px;border-radius:999px;background:${b.pop};${shadow};align-items:center;justify-content:center;text-align:center;font:800 26px/1 'Bricolage Grotesque';color:${b.ink}">FRESH<br>FROM THE<br>FRYER</div>
    <div class="a" style="left:940px;top:810px;width:160px;height:160px;${ph("chew", 1)};${shadow}"></div>
    <div class="a" style="left:120px;top:110px;font:800 22px Inter;color:#000">Takeaway bag, box and seal sticker</div>`);
}
function bellaJars() {
  const b = B.bella;
  const jar = (x, h, lid, label, name) => `<div class="a" style="left:${x}px;bottom:200px;width:250px"><div style="height:46px;margin:0 22px;background:${lid}"></div><div style="height:${h}px;background:${label};${shadow};border-radius:22px 22px 30px 30px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px">${b.mark(70)}<div style="font:italic 400 30px 'Instrument Serif';color:${b.ink}">${name}</div><div class="mono" style="font-size:11px;color:${b.accent}">250 ML</div></div></div>`;
  return page(T.soft, `${jar(160, 380, b.ink, b.paper, "Hair butter")}${jar(475, 450, b.accent, "#fff", "Curl cream")}${jar(790, 330, b.pop, b.paper, "Scalp oil")}<div class="a" style="left:160px;top:150px">${b.logo(80)}</div>`);
}
function peezaBox() {
  const b = B.peeza;
  return page(T.black, `
    <div class="a" style="left:150px;top:150px;width:900px;height:900px;background:#C89B6A;${shadow};padding:60px;display:flex;flex-direction:column;justify-content:space-between">
      <div class="f" style="justify-content:space-between;align-items:flex-start">${b.logo(150, "#1E0F0A", "#FF6A3D")}<div style="text-align:right;font:400 40px/1 Anton;color:#1E0F0A">12"<br><span style="font-size:20px;font-family:'Space Mono'">WOOD FIRED</span></div></div>
      <div style="font:400 120px/0.9 Anton;color:#1E0F0A;text-transform:uppercase">Eat it<br>while it's hot.</div>
      <div class="f" style="justify-content:space-between;font:700 20px 'Space Mono';color:#1E0F0A"><span>WESTLANDS</span><span>OPEN TILL 11PM</span></div>
    </div>`);
}

/* ---------- events ---------- */
function gymmEvent() {
  const b = B.gymm;
  return page(T.white, `
    <div class="a" style="left:130px;top:60px;width:420px;height:1060px;background:#000;${shadow};overflow:hidden"><div style="height:560px;${ph("gymm", 4)}"></div><div style="padding:34px">${b.logo(56)}<div style="font:400 92px/0.92 Anton;color:#fff;margin-top:22px;text-transform:uppercase">Open<br>day.</div><div style="font:400 34px Anton;color:${b.pop};margin-top:16px">SAT 14 · 7AM</div></div></div>
    ${card(640, 140, 420, 280, b.pop, `<div style="padding:30px;color:#000"><div class="mono" style="font-size:12px">TICKET · FREE ENTRY</div><div style="font:400 64px/1 Anton;margin-top:20px">GYMM OPEN DAY</div><div style="font-size:16px;margin-top:20px">Sat 14 March · 7am · Kilimani</div></div>`, 3)}
    ${card(700, 540, 300, 420, "#fff", `<div style="height:16px;background:${b.pop}"></div><div style="padding:30px;text-align:center"><div style="width:150px;height:150px;margin:10px auto;border-radius:999px;${ph("gymm", 6, "50% 30%")}"></div><div style="font:400 40px Anton;margin-top:16px">COACH</div><div style="font-size:16px;color:#444">Kevin M.</div><div style="margin-top:22px">${b.logo(34, "#000")}</div></div>`, -3)}`);
}
function bellaBackdrop() {
  const b = B.bella;
  const tile = Array.from({ length: 30 }, (_, i) => `<div class="f" style="width:180px;height:120px;align-items:center;justify-content:center">${i % 2 ? b.mark(52, "#fff", b.pop) : `<span style="font:italic 400 40px 'Instrument Serif';color:#fff">Bella</span>`}</div>`).join("");
  return page(T.soft, `
    <div class="a f" style="left:150px;top:90px;width:900px;height:620px;background:${b.ink};${shadow};flex-wrap:wrap;align-content:center;justify-content:center">${tile}</div>
    ${card(150, 780, 420, 300, b.paper, `<div class="f" style="height:100%"><div style="width:190px;${ph("bella", 1)}"></div><div style="padding:24px;color:${b.ink}"><div class="mono" style="font-size:11px;color:${b.accent}">MASTERCLASS</div><div style="font:italic 400 40px/1 'Instrument Serif';margin-top:12px">Nail art, live.</div><div style="font-size:14px;margin-top:16px">Sun 22 · 2pm</div></div></div>`)}
    ${card(630, 780, 420, 300, "#fff", `<div style="padding:30px;color:${b.ink};text-align:center"><div class="mono" style="font-size:11px;color:${b.accent}">GUEST</div><div style="font:italic 400 48px 'Instrument Serif';margin-top:24px">Mercy A.</div><div style="margin-top:34px">${b.logo(50)}</div></div>`)}`);
}
function havenOpenHouse() {
  const b = B.haven;
  return page(T.pink, `
    <div class="a" style="left:110px;top:100px;width:560px;height:1000px;background:${b.paper};${shadow};overflow:hidden"><div style="height:520px;${ph("haven", 5)}"></div><div style="padding:40px">${b.logo(70)}<div style="font:italic 400 76px/0.95 'Instrument Serif';color:${b.ink};margin-top:28px">Open house,<br>Saturday.</div><div class="mono" style="font-size:14px;color:${b.accent};margin-top:22px">KILELESHWA · 10AM–4PM · NO VIEWING FEE</div></div></div>
    ${card(730, 180, 360, 240, b.ink, `<div class="f c" style="height:100%;align-items:center;justify-content:center;gap:16px">${b.logo(64, "#fff")}<div class="mono" style="color:${b.pop};font-size:12px">STAFF</div></div>`, 3)}
    ${card(730, 500, 360, 520, "#fff", `<div style="height:240px;${ph("haven", 7)}"></div><div style="padding:24px;color:${b.ink}"><div style="font:italic 400 34px 'Instrument Serif'">2 bed, Kileleshwa</div><div style="font-size:15px;margin-top:10px;color:#444">Lift · parking · backup water</div><div style="font:800 26px Inter;margin-top:18px">45,000 / month</div></div>`, -2)}`);
}

/* ---------- SEO & Google ---------- */
const gFont = "font-family:Arial,Helvetica,sans-serif";
function kinyoziGBP() {
  const b = B.kinyozi;
  return page(T.soft, `<div class="a" style="left:240px;top:70px;width:720px;height:1060px;background:#fff;${shadow};${gFont};overflow:hidden">
    <div class="f" style="height:300px;gap:4px">${[3, 0].map((n) => `<div style="flex:1;${ph("kinyozi", n)}"></div>`).join("")}</div>
    <div style="padding:30px 36px">
      <div style="font-size:40px;color:#202124">Kinyozi Barbers</div>
      <div style="font-size:19px;color:#70757a;margin-top:8px">Barber shop in Nairobi</div>
      <div class="f" style="gap:12px;margin-top:26px">${["Directions", "Call", "Website", "Share"].map((x, i) => `<div style="padding:12px 22px;border-radius:999px;font-size:17px;${i ? "border:1px solid #dadce0;color:#1a73e8" : "background:#1a73e8;color:#fff"}">${x}</div>`).join("")}</div>
      <div style="margin-top:30px;border-top:1px solid #eee;font-size:19px;color:#202124;line-height:2.2;padding-top:14px">
        <div><b>Address:</b> Ngong Road, Nairobi</div>
        <div><b>Hours:</b> <span style="color:#188038">Open</span> · Closes 9 pm</div>
        <div><b>Services:</b> Fades, beard trims, hot towel shave</div>
        <div><b>Website:</b> <span style="color:#1a73e8">kinyozi.co.ke</span></div>
      </div>
      <div class="f" style="gap:8px;margin-top:22px">${[1, 4, 5].map((n) => `<div style="flex:1;height:150px;${ph("kinyozi", n)}"></div>`).join("")}</div>
    </div></div>
    <div class="a" style="left:240px;top:1140px;font:600 18px Inter;color:#000">Google Business profile, set up and filled in</div>`);
}
function havenSearch() {
  const res = (url, title, desc, links = "") => `<div style="margin-top:38px"><div style="font-size:16px;color:#202124">${url}</div><div style="font-size:26px;color:#1a0dab;margin-top:6px">${title}</div><div style="font-size:17px;color:#4d5156;line-height:1.55;margin-top:6px">${desc}</div>${links}</div>`;
  return page(T.white, `<div class="a" style="left:90px;top:120px;width:1020px;height:960px;background:#fff;border:1px solid #e5e5e5;${shadow};${gFont};padding:40px 56px">
    <div class="f" style="align-items:center;gap:22px"><div style="font-size:30px;color:#5f6368">Search</div><div style="flex:1;border:1px solid #dfe1e5;border-radius:999px;padding:14px 24px;font-size:19px;color:#202124">2 bedroom apartment to rent kileleshwa</div></div>
    ${res("haven.co.ke › kileleshwa", "2 Bedroom Apartments to Rent in Kileleshwa | haven", "Real photos of every flat. Lift, parking and backup water. Book a viewing on WhatsApp — no viewing fee.", `<div class="f" style="gap:34px;margin-top:12px;font-size:17px;color:#1a0dab"><span>Kileleshwa</span><span>Kilimani</span><span>Lavington</span><span>Book a viewing</span></div>`)}
    ${res("haven.co.ke", "haven — Homes to Rent in Nairobi", "Flats and houses to rent across Nairobi, each one visited and photographed by us.")}
    ${res("haven.co.ke › about", "About haven | Letting agents, Nairobi", "We walk every home before you see it. Six areas, no viewing fee.")}
    <div class="a" style="left:56px;bottom:40px;right:56px;border-top:1px solid #eee;padding-top:18px;font:600 17px Inter;color:#000">Page titles and descriptions written for each page, sitemap sent to Search Console</div>
  </div>`);
}
function chewMaps() {
  const b = B.chew;
  const roads = `repeating-linear-gradient(90deg,transparent 0 160px,#fff 160px 176px),repeating-linear-gradient(0deg,transparent 0 200px,#fff 200px 214px),#e8eae6`;
  return page(T.white, `<div class="a" style="inset:80px;background:${roads};${shadow};overflow:hidden;${gFont}">
    <div class="a" style="left:-60px;top:330px;width:1300px;height:40px;background:#fde293;transform:rotate(-12deg)"></div>
    <div class="a" style="left:520px;top:300px;text-align:center"><svg width="64" height="88" viewBox="0 0 24 33"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 21 12 21s12-12 12-21C24 5.4 18.6 0 12 0z" fill="#EA4335"/><circle cx="12" cy="12" r="4.5" fill="#B31412"/></svg><div style="font:700 20px Arial;color:#B31412;margin-top:4px;text-shadow:0 0 4px #fff">Chew</div></div>
    <div class="a" style="left:40px;bottom:40px;width:560px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.2);display:flex">
      <div style="width:180px;${ph("chew", 0)}"></div>
      <div style="padding:22px"><div style="font-size:26px;color:#202124">Chew</div><div style="font-size:16px;color:#70757a;margin-top:4px">Fried chicken restaurant</div><div style="font-size:16px;margin-top:10px"><span style="color:#188038">Open</span> · Closes 11 pm</div><div class="f" style="gap:10px;margin-top:16px">${["Directions", "Order"].map((x, i) => `<span style="padding:9px 18px;border-radius:999px;font-size:15px;${i ? "border:1px solid #dadce0;color:#1a73e8" : "background:#1a73e8;color:#fff"}">${x}</span>`).join("")}</div></div>
    </div>
    <div class="a" style="right:40px;top:40px;background:#fff;padding:14px 20px;font:600 17px Inter;color:#000;box-shadow:0 2px 10px rgba(0,0,0,.15)">Google Maps pin, placed and verified</div>
  </div>`);
}

export const EXAMPLES = {
  logo: [
    ["Chew", () => logoSheet("chew")], ["kinyozi", () => logoSheet("kinyozi")], ["Bella", () => logoSheet("bella")],
    ["maji", () => oneLogo("maji")], ["Tumaini Academy", () => oneLogo("tumaini")], ["duka la Mama", () => oneLogo("duka")],
    ["peeza", () => oneLogo("peeza")], ["gymm", () => oneLogo("gymm")], ["haven", () => oneLogo("haven")],
  ],
  brandkit: [["haven", () => kit("haven")], ["Bella", () => kit("bella")], ["gymm", () => kit("gymm")]],
  flyer: [["Chew A5 flyer", chewFlyer], ["peeza trifold menu", peezaTrifold], ["Bella price list", bellaPriceList]],
  profile: [["haven company profile", havenProfile], ["gymm profile", gymmProfile], ["kinyozi pitch deck", kinyoziDeck]],
  cards: [["kinyozi business cards", kinyoziCards], ["haven letterhead & cards", havenStationery], ["Bella cards & email signature", bellaCards]],
  packaging: [["Chew bag, box & sticker", chewPack], ["Bella jar labels", bellaJars], ["peeza pizza box", peezaBox]],
  event: [["gymm open day", gymmEvent], ["Bella masterclass", bellaBackdrop], ["haven open house", havenOpenHouse]],
  seo: [["kinyozi Google profile", kinyoziGBP], ["haven search results", havenSearch], ["Chew on Google Maps", chewMaps]],
};

/* ---------- render ----------
   One Chromium over the DevTools protocol, waiting for fonts and photos
   before each shot (the one-shot --screenshot mode skips web fonts). */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pw = join(homedir(), ".cache/ms-playwright");
const CHROME = join(pw, readdirSync(pw).filter((d) => d.startsWith("chromium-")).sort().pop(), "chrome-linux64/chrome");
const only = process.argv[2];
mkdirSync(OUT, { recursive: true });
const tmp = join(tmpdir(), "tessy-design");
mkdirSync(tmp, { recursive: true });

const port = 9700 + Math.floor(Math.random() * 200);
const chrome = spawn(CHROME, ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
await sleep(2000);
const tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
const ws = new WebSocket(tabs.find((t) => t.type === "page").webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result ?? { error: m.error }); pending.delete(m.id); }
};
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
await send("Emulation.setDeviceMetricsOverride", { width: S, height: S, deviceScaleFactor: 1, mobile: false });

for (const [key, list] of Object.entries(EXAMPLES)) {
  if (only && only !== key) continue;
  for (const [i, [title, make]] of list.entries()) {
    const html = join(tmp, `${key}-${i + 1}.html`);
    writeFileSync(html, make());
    await send("Page.navigate", { url: `file://${html}` });
    await sleep(500);
    await send("Runtime.evaluate", { awaitPromise: true, expression: `(async () => { await document.fonts.ready; const urls = [...document.querySelectorAll("*")].map((e) => getComputedStyle(e).backgroundImage).filter((b) => b.startsWith("url(")).map((b) => b.slice(5, -2)); await Promise.all(urls.map((u) => new Promise((r) => { const im = new Image(); im.onload = im.onerror = r; im.src = u; }))); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); })()` });
    const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 84, clip: { x: 0, y: 0, width: S, height: S, scale: 1000 / S } });
    writeFileSync(join(OUT, `${key}-${i + 1}.jpg`), Buffer.from(shot.data, "base64"));
    console.log("✓", key, i + 1, title);
  }
}
ws.close();
chrome.kill();
