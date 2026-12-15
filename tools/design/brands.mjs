/* The six sample businesses from the ad posters (tools/posters), as plain
   design tokens for the print and brand examples. Photos are CC0
   StockSnap shots (found through Openverse) in tools/design/photos. */
import { resolve } from "node:path";

const PHOTOS = resolve(import.meta.dirname, "photos");
/* ph("chew", 2) → the third Chew photo as a cover background. */
export const ph = (brand, n, pos = "50% 50%") => `background-image:url('file://${PHOTOS}/${brand}-${n}.jpg');background-size:cover;background-position:${pos}`;

const roof = (c, w) => `<svg width="${w}" height="${w * 0.37}" viewBox="0 0 70 26" style="display:block"><path d="M4 24 L35 4 L66 24" fill="none" stroke="${c}" stroke-width="5"/></svg>`;
const spark = (c, w) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="${c}"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"/></svg>`;
const squiggle = (c, w) => `<svg width="${w}" height="${w * 0.16}" viewBox="0 0 100 16" style="display:block;margin:0 auto"><path d="M2 8 Q14 0 26 8 T50 8 T74 8 T98 8" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;
const pole = `repeating-linear-gradient(-45deg,#E63B2E 0 12px,#fff 12px 24px,#1D4ED8 24px 36px,#fff 36px 48px)`;

/* logo(size, ink): size is the main word's font size in px. */
export const B = {
  chew: {
    name: "Chew", line: "Fried chicken · Nairobi", paper: "#FFF6E8", ink: "#2B1206", pop: "#FFB81C", accent: "#C8321E",
    head: "'Bricolage Grotesque'",
    swatches: [["Fryer", "#2B1206"], ["Yolk", "#FFB81C"], ["Chilli", "#C8321E"], ["Cream", "#FFF6E8"]],
    logo: (s = 72, c = "#2B1206", p = "#FFB81C") => `<div style="display:inline-block;text-align:center;line-height:1;color:${c}"><div style="font:600 ${s}px 'Bricolage Grotesque';letter-spacing:.42em;margin-right:-.42em">CHEW</div><div style="margin-top:${s * 0.12}px">${squiggle(p, s * 2.6)}</div></div>`,
    mark: (s = 80, c = "#2B1206") => `<div style="font:800 ${s}px/1 'Bricolage Grotesque';color:${c}">C</div>`,
  },
  peeza: {
    name: "peeza", line: "Wood-fired pizza · Westlands", paper: "#1E0F0A", ink: "#FFF3E9", pop: "#FF6A3D", accent: "#FFC93C",
    head: "Anton",
    swatches: [["Oven", "#1E0F0A"], ["Flame", "#FF6A3D"], ["Cheese", "#FFC93C"], ["Dough", "#FFF3E9"]],
    logo: (s = 92, c = "#FFF3E9", p = "#FF6A3D") => `<span style="font:800 ${s}px/1 'Bricolage Grotesque';letter-spacing:-.06em;color:${c}">peeza<span style="color:${p}">.</span></span>`,
    mark: (s = 80, c = "#FFF3E9", p = "#FF6A3D") => `<span style="font:800 ${s}px/1 'Bricolage Grotesque';color:${c}">p<span style="color:${p}">.</span></span>`,
  },
  kinyozi: {
    name: "kinyozi", line: "Barbers · Ngong Road", paper: "#F1F2F4", ink: "#0F1A2E", pop: "#FF5446", accent: "#1D4ED8",
    head: "'Bricolage Grotesque'",
    swatches: [["Navy", "#0F1A2E"], ["Pole red", "#E0352B"], ["Pole blue", "#1D4ED8"], ["Steel", "#F1F2F4"]],
    logo: (s = 88, c = "#0F1A2E") => `<div style="display:inline-block;color:${c}"><div style="font:800 ${s}px/1 'Bricolage Grotesque';letter-spacing:-.05em">kinyozi</div><div style="height:${s * 0.14}px;margin-top:${s * 0.09}px;background:${pole}"></div></div>`,
    mark: (s = 80, c = "#0F1A2E") => `<div style="display:inline-block;color:${c}"><div style="font:800 ${s}px/1 'Bricolage Grotesque'">k</div><div style="height:${s * 0.14}px;margin-top:${s * 0.06}px;background:${pole}"></div></div>`,
  },
  bella: {
    name: "Bella", line: "Hair, nails & lashes · Kilimani", paper: "#FDF1F3", ink: "#3B1430", pop: "#F5A9C0", accent: "#B03A73",
    head: "'Instrument Serif'",
    swatches: [["Plum", "#3B1430"], ["Berry", "#B03A73"], ["Blush", "#F5A9C0"], ["Milk", "#FDF1F3"]],
    logo: (s = 118, c = "#3B1430", p = "#B03A73") => `<span style="display:inline-flex;align-items:flex-start;gap:${s * 0.04}px;color:${c}"><span style="font:italic 400 ${s}px/.8 'Instrument Serif';letter-spacing:-.02em">Bella</span>${spark(p, s * 0.29)}</span>`,
    mark: (s = 100, c = "#3B1430", p = "#B03A73") => `<span style="display:inline-flex;align-items:flex-start;color:${c}"><span style="font:italic 400 ${s}px/.8 'Instrument Serif'">B</span>${spark(p, s * 0.3)}</span>`,
  },
  gymm: {
    name: "gymm", line: "Strength & classes · Kilimani", paper: "#000000", ink: "#FFFFFF", pop: "#FF3B1F", accent: "#FF3B1F",
    head: "Anton",
    swatches: [["Iron", "#000000"], ["Signal", "#FF3B1F"], ["Chalk", "#FFFFFF"], ["Rubber", "#2A2A2A"]],
    logo: (s = 80, c = "#FFFFFF", p = "#FF3B1F") => `<span style="display:inline-flex;align-items:center;gap:${s * 0.15}px;color:${c}"><span style="width:${s * 0.22}px;height:${s * 0.72}px;background:${p}"></span><span style="font:400 ${s}px/1 Anton;letter-spacing:${s * 0.025}px">GYMM</span></span>`,
    mark: (s = 80, c = "#FFFFFF", p = "#FF3B1F") => `<span style="display:inline-flex;align-items:center;gap:${s * 0.12}px;color:${c}"><span style="width:${s * 0.22}px;height:${s * 0.72}px;background:${p}"></span><span style="font:400 ${s}px/1 Anton">G</span></span>`,
  },
  haven: {
    name: "haven", line: "Homes to rent · Nairobi", paper: "#F3EEE5", ink: "#1C3A2E", pop: "#E7C07A", accent: "#B5552F",
    head: "'Instrument Serif'",
    swatches: [["Forest", "#1C3A2E"], ["Brass", "#E7C07A"], ["Clay", "#B5552F"], ["Linen", "#F3EEE5"]],
    logo: (s = 112, c = "#1C3A2E") => `<span style="display:inline-block;position:relative;color:${c};padding-top:${s * 0.12}px"><span style="position:absolute;left:${s * 0.27}px;top:${-s * 0.02}px">${roof(c, s * 0.62)}</span><span style="font:italic 400 ${s}px/.85 'Instrument Serif';letter-spacing:-.02em">haven</span></span>`,
    mark: (s = 100, c = "#1C3A2E") => `<span style="display:inline-block;position:relative;color:${c};padding-top:${s * 0.2}px"><span style="position:absolute;left:${-s * 0.06}px;top:0">${roof(c, s * 0.7)}</span><span style="font:italic 400 ${s}px/.85 'Instrument Serif'">h</span></span>`,
  },
};
