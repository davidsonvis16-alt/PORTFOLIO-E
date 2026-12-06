/* Tessy logo set, drawn from the same 4×5 square blocks as the site logo.
   node tools/brand/logo.mjs → public/brand/*.svg (PNGs: see render step). */
import { writeFileSync } from "fs";

const G = {
  T: ["####", ".##.", ".##.", ".##.", ".##."],
  E: ["####", "#...", "###.", "#...", "####"],
  S: ["####", "#...", "####", "...#", "####"],
  Y: ["#..#", "#..#", "####", ".##.", ".##."],
};
const PINK = "#e0479e";

/* Blocks for a line of text starting at (x, y); returns [path, width]. */
function line(text, x0, y0) {
  let d = "", x = x0;
  for (const ch of text) {
    const g = G[ch];
    g.forEach((row, r) => [...row].forEach((c, k) => { if (c === "#") d += `M${x + k} ${y0 + r}h1v1h-1z`; }));
    x += g[0].length + 1;
  }
  return [d, x - x0 - 1];
}
const dot = (x, y, tilt = true) => `<rect x="${x}" y="${y}" width="1" height="1" fill="${PINK}"${tilt ? ` transform="rotate(-12 ${x + 0.5} ${y + 0.5})"` : ""}/>`;
const svg = (w, h, inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ""}${inner}</svg>\n`;

const out = {};
for (const [name, ink, bg] of [["black", "#000", null], ["white", "#fff", null], ["on-black", "#fff", "#000"], ["on-white", "#000", "#fff"]]) {
  // 1. Wordmark: TESSY.
  const [w1, wW] = line("TESSY", 1, 1);
  out[`tessy-wordmark-${name}`] = svg(wW + 4, 7, `<path d="${w1}" fill="${ink}"/>${dot(wW + 2, 5)}`, bg);

  // 2. Stacked square: TES / SY.
  const [a] = line("TES", 2, 2);
  const [b] = line("SY", 2, 8);
  out[`tessy-stacked-${name}`] = svg(18, 15, `<path d="${a}${b}" fill="${ink}"/>${dot(12, 12)}`, bg);

  // 3. Monogram: T and the pink block, square with room to breathe.
  const [t] = line("T", 2, 2);
  out[`tessy-icon-${name}`] = svg(10, 9, `<path d="${t}" fill="${ink}"/>${dot(7, 6)}`, bg);
}
for (const [k, v] of Object.entries(out)) writeFileSync(`public/brand/${k}.svg`, v);
console.log(Object.keys(out).join("\n"));
