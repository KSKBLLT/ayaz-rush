import * as THREE from 'three';
import { box, cyl, cone, ball, octa, torus, put, merge } from './geo.js';
import { kit } from './kit.js';

// A prop is { lit, glow, lights } in local space with the origin on the ground.
// lit takes scene light, glow is unlit (windows, bulbs), lights are soft halos.
const WARM = [1, 0.78, 0.42];
export const BULBS = [0xff4b3a, 0xffc531, 0xfff3dc];
const bulbRGB = BULBS.map((h) => new THREE.Color(h)).map((c) => [c.r * 1.2 + 0.1, c.g * 1.2 + 0.1, c.b * 1.2 + 0.1]);

// Trees, rocks, snowmen, lamps, log houses and trimmings are models of the
// Kenney Holiday Kit; people, kickers, the yurt and everything Kazakh are
// built here from boxes.
const GOLD = (h) => (h >> 16) === 0xff; // the kit keeps pure 0xff red for glass, stars and gold baubles

// name: a kit model; h: its height on the piste in metres
export const tree = (name, h) => ({ lit: kit(name, h / 1.92).lit });
// s: metres per kit unit
export const model = (name, s) => ({ lit: kit(name, s).lit });
export const snowman = () => ({ lit: kit('snowman-hat', 2.1).lit });

// orange safety net across part of the piste; low enough to hop over
export function fence(w = 6) {
  const parts = [put(box(w, 0.62, 0.06, 0xff6a1f, 0xff9a3d), 0, 0.6, 0), put(box(w, 0.08, 0.1, 0xfff3dc), 0, 0.93, 0)];
  for (let i = 0; i <= 3; i++) parts.push(put(cyl(0.06, 0.06, 1.1, 5, 0x171a46), -w / 2 + (w * i) / 3, 0.55, 0));
  return { lit: merge(parts) };
}

export function lamp() {
  const { lit, glow } = kit('lantern', 2.5, GOLD);
  glow.computeBoundingBox();
  const y = (glow.boundingBox.min.y + glow.boundingBox.max.y) / 2;
  return { lit, glow, lights: [[0, y, 0, 5.5, ...WARM]], pool: [0, 0, 4.6] };
}

// A log house put together from the kit's wall, corner and roof pieces on
// their one-cell grid: two cells wide, two deep, gable and door to the piste.
// It stands on a stone plinth built here, because the slope is never level.
const S = 2.7; // metres per cell
const BASE = 0.5;
// k: 1 or -1, the side the door and the chimney are on
export function chalet(k = 1) {
  const deck = 1.25 * S + 0.9; // middle of the porch boards in front of the wall
  const lit = [
    put(box(2.5 * S, 1.3, 2.5 * S + 1.8, 0x6b6880, 0x8a879c), 0, BASE - 0.65, 0.9),
    put(box(2.5 * S + 0.3, 0.12, 1.9, 0xdfe8ff, 0xffffff), 0, BASE + 0.02, deck),
  ];
  const glow = [];
  // a piece in cell (cx, cz), y cells up, turned q quarter turns: 0 faces the piste, 1 the right
  const add = (name, cx, cz, q = 0, y = 0) => {
    const at = [cx * S, BASE + y * S, cz * S, 0, (q * Math.PI) / 2];
    lit.push(put(kit(name, S).lit, ...at));
    // the kit leaves windows open, so a lit pane goes behind the glazing bars
    const pane = name.includes('window') ? [0.44, 0.44, 0.6] : name.includes('door') ? [0.5, 0.8, 0.4] : null;
    if (pane) glow.push(put(put(box(pane[0] * S, pane[1] * S, 0.05, 0xffb84d, 0xffe9a8), 0, pane[2] * S, 0.6 * S - 0.03), ...at));
  };
  add('cabin-window-a', -0.5 * k, 0.5);
  add('cabin-door-rotate', 0.5 * k, 0.5);
  for (const [cx, cz, q] of [[0.5, 0.5, 1], [-0.5, 0.5, 3]]) add('cabin-window-a', cx, cz, q);
  for (const [cx, cz, q] of [[0.5, -0.5, 1], [-0.5, -0.5, 3], [0.5, -0.5, 2], [-0.5, -0.5, 2]]) add('cabin-wall', cx, cz, q);
  for (const [cx, cz, q] of [[-0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, -0.5, 2], [-0.5, -0.5, 3]]) add('cabin-corner-logs', cx, cz, q);
  // each gable is two half pieces; the mirrored half is the same piece turned round in the next cell
  for (const [cx, cz, q] of [[0.5, 0.5, 0], [-0.5, 1.5, 2], [-0.5, -0.5, 2], [0.5, -1.5, 0]]) add('cabin-wall-roof', cx, cz, q, 1);
  for (const cz of [0.5, -0.5]) for (const sx of [1, -1]) add(cz < 0 && sx === k ? 'cabin-roof-snow-chimney' : 'cabin-roof-snow', 0.5 * sx, cz, sx > 0 ? 0 : 2, 1);
  // on the porch: a bench under the window, parcels by the door
  lit.push(put(kit('bench', 1.5).lit, -0.5 * k * S, BASE + 0.08, deck - 0.2));
  lit.push(put(kit('present-a-cube', 1.5).lit, 1.02 * k * S, BASE + 0.08, deck, 0, 0.5), put(kit('present-b-rectangle', 1.3).lit, 0.86 * k * S, BASE + 0.08, deck + 0.55, 0, -0.3));
  const lights = [[-0.5 * k * S, BASE + 0.6 * S, S + 0.5, 5.5, ...WARM]];
  // garland under the eaves of the gable facing the piste
  for (let i = 0; i <= 10; i++) {
    const u = (i / 5 - 1) * 1.2;
    const p = [u * S, BASE + (1.93 - Math.abs(u)) * S, 1.2 * S + 0.1];
    glow.push(put(octa(0.13, BULBS[i % 3]), ...p));
    lights.push([...p, 1.5, ...bulbRGB[i % 3]]);
  }
  return { lit: merge(lit), glow: merge(glow), lights, porch: [0.5 * k * S, BASE + 0.3, deck], chimney: [0.7 * k * S, BASE + 2.32 * S, -0.5 * S], pool: [0, S + 2.6, 5.2] };
}

export function yurt() {
  const lit = [
    put(cyl(3, 3, 2, 12, 0xd9cdb8, 0xf5ecdb), 0, 1, 0),
    put(cyl(3.04, 3.04, 0.34, 12, 0xc22f28), 0, 1.72, 0),
    put(cyl(3.05, 3.05, 0.08, 12, 0xffc531), 0, 1.5, 0),
    put(cyl(3.05, 3.05, 0.08, 12, 0x2a7fbf), 0, 0.32, 0),
    put(cyl(0.75, 3.2, 1.55, 12, 0xe9dfcc, 0xffffff), 0, 2.78, 0),
    put(cyl(0.78, 0.78, 0.16, 12, 0x6b3f2a), 0, 3.6, 0),
    put(box(1.2, 1.7, 0.16, 0xb1302a, 0xe23b2e), 0, 0.95, 2.98),
    put(box(0.34, 0.34, 0.05, 0xffc531), 0, 1.1, 3.08, 0, 0, Math.PI / 4),
    put(box(2, 0.14, 1.3, 0xdfe8ff, 0xffffff), 0, 0.08, 3.6),
  ];
  // ram's horn ornament, simplified to diamonds around the wall
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.26;
    lit.push(put(box(0.3, 0.3, 0.05, 0xfff3dc), Math.sin(a) * 3.07, 1.72, Math.cos(a) * 3.07, 0, a, Math.PI / 4));
  }
  const glow = [put(cyl(0.62, 0.62, 0.06, 10, 0xffc66b), 0, 3.7, 0), put(octa(0.16, 0xffe2a0), 0.9, 1.9, 3.05)];
  const lights = [[0, 3.9, 0, 7, ...WARM], [0.9, 1.9, 3.2, 4.5, ...WARM]];
  for (let i = 0; i < 9; i++) {
    const a = -0.9 + (1.8 * i) / 8;
    const p = [Math.sin(a) * 3.12, 2.05 - 0.12 * Math.cos(a * 3.5), Math.cos(a) * 3.12];
    glow.push(put(octa(0.12, BULBS[i % 3]), ...p));
    lights.push([...p, 1.4, ...bulbRGB[i % 3]]);
  }
  return { lit: merge(lit), glow: merge(glow), lights, porch: [0, 0.6, 3.7], chimney: [0, 3.9, 0], pool: [0.4, 5.4, 5] };
}

const COATS = [0x2a7fbf, 0xc22f28, 0x2f8f5a, 0xffc531, 0x7a4fb0, 0xff7a1a, 0x1c1c22];
// kind: 0 ushanka, 1 bobble hat, 2 headscarf (апа), 3 miner helmet
export function npc(kind = 0, coatIdx = 0, small = false) {
  const coat = COATS[coatIdx % COATS.length];
  const parts = [
    put(cyl(0.2, 0.42, 1.0, 7, coat), 0, 0.55, 0),
    put(cyl(0.44, 0.44, 0.1, 7, 0xfff3dc), 0, 0.1, 0),
    put(ball(0.25, 0xe8b48a, 0xf2c8a0), 0, 1.3, 0),
    put(box(0.05, 0.05, 0.04, 0x1b1b2a), -0.09, 1.34, 0.23),
    put(box(0.05, 0.05, 0.04, 0x1b1b2a), 0.09, 1.34, 0.23),
    put(cyl(0.07, 0.08, 0.6, 5, coat), -0.36, 1.2, 0, 0, 0, -2.5),
    put(cyl(0.07, 0.08, 0.6, 5, coat), 0.36, 1.2, 0, 0, 0, 2.5),
    put(ball(0.09, 0xfff3dc), -0.54, 1.45, 0),
    put(ball(0.09, 0xfff3dc), 0.54, 1.45, 0),
  ];
  if (kind === 0) {
    parts.push(put(cyl(0.27, 0.29, 0.22, 7, 0x5a3b2c), 0, 1.5, 0), put(box(0.12, 0.26, 0.2, 0x7a5236), -0.3, 1.38, 0), put(box(0.12, 0.26, 0.2, 0x7a5236), 0.3, 1.38, 0));
  } else if (kind === 1) {
    parts.push(put(cone(0.27, 0.4, 7, 0xe23b2e), 0, 1.62, 0), put(ball(0.09, 0xffffff), 0, 1.84, 0), put(cyl(0.28, 0.28, 0.1, 7, 0xffffff), 0, 1.45, 0));
  } else if (kind === 2) {
    parts.push(put(ball(0.29, 0xfff3dc, 0xffffff), 0, 1.36, -0.05), put(cone(0.24, 0.5, 6, 0xfff3dc), 0, 1.0, -0.12, Math.PI));
  } else {
    parts.push(put(ball(0.28, 0xff7a1a, 0xffa23d, 8, 4), 0, 1.42, 0, 0, 0, 0, 1, 0.75, 1), put(box(0.1, 0.08, 0.06, 0xffe9a8), 0, 1.5, 0.27));
  }
  const g = merge(parts);
  if (small) g.scale(0.68, 0.68, 0.68);
  return g;
}

// the parcel that flies to a house, centred on its middle
export const giftGeo = () => kit('present-b-cube', 1.15).lit.translate(0, -0.27, 0);

// A chocolate chip cookie, face to the rider.
export function cookieGeo() {
  const parts = [put(cyl(0.42, 0.42, 0.14, 10, 0xc98a45, 0xf0c887), 0, 0, 0, Math.PI / 2)];
  for (const [x, y] of [[-0.18, 0.14], [0.14, 0.2], [0.02, -0.04], [-0.12, -0.22], [0.22, -0.14]]) {
    parts.push(put(box(0.1, 0.1, 0.17, 0x4a2a1a), x, y, 0, 0, 0, 0.4));
  }
  return merge(parts);
}

export function powerGeo(type) {
  if (type === 'milk') {
    return merge([
      put(cyl(0.2, 0.2, 0.46, 8, 0xdfe9ff, 0xffffff), 0, -0.1, 0),
      put(cyl(0.11, 0.2, 0.16, 8, 0xffffff), 0, 0.21, 0),
      put(cyl(0.11, 0.11, 0.1, 8, 0xffffff), 0, 0.34, 0),
      put(cyl(0.125, 0.125, 0.07, 8, 0x2a7fbf), 0, 0.42, 0),
      put(cyl(0.205, 0.205, 0.18, 8, 0x2a7fbf), 0, -0.1, 0),
    ]);
  }
  if (type === 'magnet') {
    return merge([put(torus(0.26, 0.1, 0xe23b2e, Math.PI), 0, 0.05, 0), put(box(0.2, 0.26, 0.2, 0xe23b2e), -0.26, -0.08, 0), put(box(0.2, 0.26, 0.2, 0xe23b2e), 0.26, -0.08, 0), put(box(0.2, 0.14, 0.2, 0xf4f8ff), -0.26, -0.28, 0), put(box(0.2, 0.14, 0.2, 0xf4f8ff), 0.26, -0.28, 0)]);
  }
  if (type === 'samovar') {
    return merge([
      put(cyl(0.2, 0.14, 0.4, 8, 0xc98a1c, 0xffd75a), 0, 0, 0),
      put(cyl(0.12, 0.2, 0.1, 8, 0xffd75a), 0, 0.25, 0),
      put(cyl(0.05, 0.07, 0.2, 6, 0xc98a1c), 0, 0.4, 0),
      put(cyl(0.16, 0.2, 0.08, 8, 0x8a5a14), 0, -0.24, 0),
      put(box(0.1, 0.05, 0.05, 0x8a5a14), 0.26, 0.05, 0),
      put(box(0.1, 0.05, 0.05, 0x8a5a14), -0.26, 0.05, 0),
      put(box(0.05, 0.05, 0.16, 0xfff3dc), 0, -0.08, 0.24),
    ]);
  }
  if (type === 'bell') {
    return merge([
      put(cyl(0.1, 0.3, 0.4, 8, 0xe0a41c, 0xffe27a), 0, 0, 0),
      put(cyl(0.33, 0.33, 0.06, 8, 0xffe27a), 0, -0.2, 0),
      put(ball(0.08, 0xe23b2e), 0, -0.3, 0),
      put(torus(0.08, 0.03, 0xe23b2e), 0, 0.26, 0),
    ]);
  }
  return merge([put(octa(0.34, 0xffc531, 0xfff3a8), 0, 0, 0, 0, 0, 0, 1, 1.25, 0.5), put(octa(0.34, 0xffc531, 0xfff3a8), 0, 0, 0, 0, 0, Math.PI / 2, 1, 1.25, 0.5)]);
}

// pennant on a pole, stands at the lip of a kicker
export function flag() {
  return { lit: merge([put(cyl(0.07, 0.09, 5, 5, 0x171a46), 0, 2.5, 0), put(box(1.3, 0.8, 0.06, 0xe23b2e), 0.68, 4.5, 0), put(box(1.3, 0.2, 0.07, 0xffc531), 0.68, 4.5, 0)]) };
}

// The tree at the finish: the kit's decorated one, 17 m tall, with a garland
// of bulbs wound round its own outline.
export function bigTree() {
  const H = 17;
  const { lit, glow: star } = kit('tree-decorated-snow', H / 2.29, GOLD);
  const pos = lit.attributes.position;
  const prof = new Float32Array(18); // widest point of each band of height
  for (let i = 0; i < pos.count; i++) {
    const b = Math.min(17, Math.floor((pos.getY(i) / H) * 18));
    prof[b] = Math.max(prof[b], Math.hypot(pos.getX(i), pos.getZ(i)));
  }
  const glow = [star];
  const lights = [[0, H - 0.6, 0, 14, 1, 0.9, 0.5]];
  for (let i = 0; i < 46; i++) {
    const t = i / 45;
    const a = t * Math.PI * 9;
    const y = H * (0.2 + t * 0.62);
    const r = prof[Math.floor((y / H) * 18)] * 0.86 + 0.2;
    const p = [Math.sin(a) * r, y, Math.cos(a) * r];
    glow.push(put(octa(0.2, BULBS[i % 3]), ...p));
    lights.push([...p, 2.2, ...bulbRGB[i % 3]]);
  }
  const gifts = ['present-a-cube', 'present-b-rectangle', 'present-a-round', 'present-b-cube'];
  const heap = [lit];
  for (let i = 0; i < 9; i++) {
    const a = i * 0.7 + 0.2;
    heap.push(put(kit(gifts[i % 4], 2.4 + (i % 3) * 0.5).lit, Math.sin(a) * (3.6 + (i % 2) * 1.1), 0.25, Math.cos(a) * (3.6 + (i % 2) * 1.1), 0, a * 2.3));
  }
  return { lit: merge(heap), glow: merge(glow), lights, pool: [0, 0, 11] };
}

export function pylon() {
  return {
    lit: merge([put(cyl(0.25, 0.45, 15, 6, 0x4a4f7a, 0x8a90b8), 0, 7.5, 0), put(box(4, 0.3, 0.4, 0x8a90b8), 0, 14.8, 0)]),
  };
}

export function cabin() {
  const lit = merge([put(box(1.7, 1.9, 1.7, 0xc22f28, 0xe23b2e), 0, 0, 0), put(box(1.8, 0.2, 1.8, 0xf4f8ff), 0, 1.0, 0), put(cyl(0.05, 0.05, 1.3, 4, 0x4a4f7a), 0, 1.7, 0)]);
  const glow = merge([put(box(1.74, 0.7, 1.2, 0xffd27a, 0xfff0c0), 0, 0.2, 0), put(box(1.2, 0.7, 1.74, 0xffd27a, 0xfff0c0), 0, 0.2, 0)]);
  return { lit, glow, lights: [[0, 0.2, 0, 5, ...WARM]] };
}

// Billboards and banners: flat colour, heavy italic type, like a PS2 sponsor board.
export function signTexture(lines, bg = '#171a46', fg = '#fff3dc', accent = '#e23b2e', w = 512, h = 256) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d');
  x.fillStyle = bg;
  x.fillRect(0, 0, w, h);
  x.fillStyle = accent;
  x.beginPath();
  x.moveTo(0, h);
  x.lineTo(w * 0.22, h);
  x.lineTo(w * 0.34, h * 0.8);
  x.lineTo(0, h * 0.8);
  x.fill();
  x.fillRect(0, 0, w, h * 0.06);
  x.fillStyle = fg;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  const sizes = lines.length === 1 ? [h * 0.42] : [h * 0.3, h * 0.17, h * 0.14];
  let y = lines.length === 1 ? h * 0.5 : h * 0.34;
  lines.forEach((line, i) => {
    let size = sizes[Math.min(i, sizes.length - 1)];
    x.font = `italic 900 ${size}px "Arial Black", "Segoe UI", Roboto, sans-serif`;
    const mw = x.measureText(line).width;
    if (mw > w * 0.9) {
      size *= (w * 0.9) / mw;
      x.font = `italic 900 ${size}px "Arial Black", "Segoe UI", Roboto, sans-serif`;
    }
    x.fillText(line, w / 2, y);
    y += size * 1.25;
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const signCache = new Map();
export function signMesh(key, lines, w = 8, h = 4, colors = []) {
  if (!signCache.has(key)) signCache.set(key, new THREE.MeshBasicMaterial({ map: signTexture(lines, ...colors) }));
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), signCache.get(key));
}

export const posts = (w, h) => merge([put(cyl(0.12, 0.16, h, 5, 0x171a46, 0x4a4f7a), -w / 2, h / 2, 0), put(cyl(0.12, 0.16, h, 5, 0x171a46, 0x4a4f7a), w / 2, h / 2, 0)]);
