import { box, cyl, ball, octa, torus, put, merge } from './geo.js';
import { kit } from './kit.js';
import { BULBS, npc } from './props.js';

// What the arches, the forks and the special letters put on the piste.
const RED = 0xe23b2e;
const CREAM = 0xfff3dc;
const GOLD = 0xffc531;

// A candy-striped arch to ride through. w: metres between the posts,
// h: height of the posts. The tall ones stand over the flight off a kicker.
const arches = new Map();
export function arch(w, h = 3.6) {
  const key = w + '/' + h;
  if (arches.has(key)) return arches.get(key);
  const r = h > 5 ? 0.36 : 0.25;
  const rise = h > 5 ? 2.8 : 2;
  const lit = [];
  const glow = [];
  const n = Math.round(h / 0.9);
  const seg = (h + 0.8) / n; // the posts start under the snow: the slope is never level
  // the cream stripes are unlit, so an arch reads from far up the piste at night
  const stripe = (k, g) => (k % 2 ? glow : lit).push(g);
  for (const s of [-1, 1]) for (let k = 0; k < n; k++) stripe(k, put(cyl(r, r, seg, 6, k % 2 ? CREAM : RED), (s * w) / 2, -0.8 + (k + 0.5) * seg, 0));
  const at = (t) => [(-w / 2) * Math.cos(Math.PI * t), h + rise * Math.sin(Math.PI * t)];
  for (let k = 0; k < 10; k++) {
    const [x0, y0] = at(k / 10);
    const [x1, y1] = at((k + 1) / 10);
    stripe(k + 1, put(cyl(r, r, Math.hypot(x1 - x0, y1 - y0) + 0.08, 6, k % 2 ? RED : CREAM), (x0 + x1) / 2, (y0 + y1) / 2, 0, 0, 0, Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2));
  }
  for (let k = 1; k < 6; k++) {
    const [x, y] = at(k / 6);
    glow.push(put(octa(0.18, BULBS[k % 3]), x, y - r - 0.3, 0));
  }
  const p = { lit: merge(lit), glow: merge(glow), lights: [[0, h + rise - 0.7, 0, 3.4, 1, 0.8, 0.45]], top: h + rise };
  arches.set(key, p);
  return p;
}
// the gold drop that hangs in an arch until the rider takes it
export const archMark = () => put(octa(0.45, GOLD, 0xfff3a8), 0, 0, 0, 0, 0, 0, 1, 1.5, 1);

// The crown of a yurt stood on edge: a gold rim with the pole ends around
// it. The hoop to fly through in the shanyrak mini-game.
// a target of the Mergen range: red and cream rings round a gold eye, facing up the piste
export const target = () =>
  merge([
    put(cyl(0.95, 0.95, 0.12, 16, RED), 0, 0, 0, Math.PI / 2),
    put(cyl(0.72, 0.72, 0.16, 16, CREAM), 0, 0, 0, Math.PI / 2),
    put(cyl(0.5, 0.5, 0.2, 16, RED), 0, 0, 0, Math.PI / 2),
    put(cyl(0.25, 0.25, 0.24, 16, GOLD), 0, 0, 0, Math.PI / 2),
  ]);

export const RING = 4.3;
export function shanyrak() {
  const parts = [torus(RING, 0.34, GOLD)];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    parts.push(put(cyl(0.1, 0.17, 1.1, 4, RED), Math.cos(a) * (RING + 0.8), Math.sin(a) * (RING + 0.8), 0, 0, 0, a - Math.PI / 2));
  }
  return merge(parts);
}
export const pole = (h) => cyl(0.14, 0.2, h, 5, 0x171a46, 0x4a4f7a);

// An asyk stood on end: the knuckle bone of the old game, grown to the size
// of a skittle. The red one is the saka, the bone that is thrown.
export function asyk(col = 0xffc531, hi = 0xfff0b0) {
  const knob = (x, y, r) => put(ball(r, col, hi, 6, 4), x, y, 0);
  return merge([put(box(0.8, 1, 0.56, col, hi), 0, 0.95, 0), knob(-0.24, 1.55, 0.34), knob(0.24, 1.55, 0.34), knob(-0.24, 0.36, 0.36), knob(0.24, 0.36, 0.36)]);
}

// things a child lost on the piste and asks for in a letter
export const LOST = {
  hat: () => merge([put(cyl(0.46, 0.5, 0.28, 8, CREAM, 0xffffff), 0, 0.14, 0), put(ball(0.42, RED, 0xff6a52, 8, 5), 0, 0.32, 0, 0, 0, 0, 1, 1.15, 1), put(ball(0.14, GOLD), 0, 0.86, 0)]),
  mitten: () =>
    merge([
      put(ball(0.36, 0x2a7fbf, 0x5fb0e6, 8, 5), 0, 0.6, 0, 0, 0, 0, 0.9, 1.25, 0.55),
      put(ball(0.17, 0x2a7fbf, 0x5fb0e6, 6, 4), 0.36, 0.5, 0, 0, 0, -0.6, 1, 1.4, 0.8),
      put(cyl(0.3, 0.33, 0.26, 8, CREAM, 0xffffff), 0, 0.13, 0, 0, 0, 0, 1, 1, 0.6),
    ]),
};
// the light that stands over a lost thing, seen from far up the piste
export const beam = () => put(cyl(0.1, 0.32, 26, 5, GOLD, 0xfff3a8), 0, 14, 0);

// the sleigh that races the rider in the baige: a reindeer, a sled, a driver
export function rival() {
  return merge([put(kit('reindeer', 1.9).lit, 0, 0, -1.7), put(kit('sled', 2).lit, 0, 0, 1.3), put(npc(1, 1, true), 0, 0.5, 1.3, 0, Math.PI)]);
}
