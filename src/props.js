import * as THREE from 'three';
import { box, cyl, cone, ball, ico, octa, torus, prism, put, merge, flat } from './geo.js';

// A prop is { lit, glow, lights } in local space with the origin on the ground.
// lit takes scene light, glow is unlit (windows, bulbs), lights are soft halos.
const WARM = [1, 0.78, 0.42];
export const BULBS = [0xff4b3a, 0xffc531, 0xfff3dc];
const bulbRGB = BULBS.map((h) => new THREE.Color(h)).map((c) => [c.r * 1.2 + 0.1, c.g * 1.2 + 0.1, c.b * 1.2 + 0.1]);

export function spruce(h = 9, r = 2.3) {
  const parts = [put(cyl(0.2, 0.32, h * 0.24, 5, 0x3d2a24, 0x5a3b2c), 0, h * 0.12, 0)];
  const n = 5;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const hh = h * 0.36 * (1 - 0.3 * t);
    const tier = cone(r * (1 - 0.74 * t), hh, 7, 0x143c3e, i > 1 ? 0xdcebf2 : 0x8fb9b4);
    parts.push(put(tier, 0, h * (0.3 + 0.6 * t), 0, 0, i * 0.5, 0));
  }
  return { lit: merge(parts) };
}

export function rock(s = 1) {
  const g = ico(1, 0x23263f, 0x6f789e); // dark against the snow: a rock must be seen early
  put(g, 0, 0.55 * s, 0, 0.3, 0.7, 0.1, 1.25 * s, 0.85 * s, 1.05 * s);
  return { lit: flat(g) };
}

// White on white would vanish, so the snowman wears loud things: a red
// bucket, a gold scarf, and a blue shade on its lower half.
export function snowman() {
  const parts = [
    put(ball(0.72, 0x8fa6dc, 0xffffff), 0, 0.6, 0),
    put(ball(0.52, 0xa9bbe6, 0xffffff), 0, 1.5, 0),
    put(ball(0.37, 0xc3d0ee, 0xffffff), 0, 2.2, 0),
    put(cone(0.09, 0.45, 5, 0xff7a1a), 0, 2.2, 0.5, Math.PI / 2),
    put(box(0.08, 0.08, 0.05, 0x1b1b2a), -0.13, 2.32, 0.33),
    put(box(0.08, 0.08, 0.05, 0x1b1b2a), 0.13, 2.32, 0.33),
    put(cyl(0.4, 0.46, 0.2, 8, 0xffc531), 0, 1.92, 0),
    put(box(0.16, 0.5, 0.1, 0xffc531), 0.2, 1.62, 0.42),
    put(cyl(0.27, 0.34, 0.42, 8, 0xb1302a, 0xe23b2e), 0, 2.68, 0, 0, 0, 0.12),
    put(cyl(0.04, 0.04, 0.9, 4, 0x4a2f25), -0.75, 1.6, 0, 0, 0, 1.0),
    put(cyl(0.04, 0.04, 0.9, 4, 0x4a2f25), 0.75, 1.6, 0, 0, 0, -1.0),
  ];
  return { lit: merge(parts) };
}

// orange safety net across part of the piste; low enough to hop over
export function fence(w = 6) {
  const parts = [put(box(w, 0.62, 0.06, 0xff6a1f, 0xff9a3d), 0, 0.6, 0), put(box(w, 0.08, 0.1, 0xfff3dc), 0, 0.93, 0)];
  for (let i = 0; i <= 3; i++) parts.push(put(cyl(0.06, 0.06, 1.1, 5, 0x171a46), -w / 2 + (w * i) / 3, 0.55, 0));
  return { lit: merge(parts) };
}

export function lamp() {
  const lit = merge([
    put(cyl(0.07, 0.1, 4.2, 5, 0x171a46, 0x2a2f7a), 0, 2.1, 0),
    put(box(0.9, 0.07, 0.07, 0x2a2f7a), 0.4, 4.15, 0),
    put(cone(0.3, 0.22, 6, 0xf4f8ff), 0.8, 4.12, 0),
  ]);
  const glow = put(octa(0.2, 0xffe2a0), 0.8, 3.86, 0);
  return { lit, glow, lights: [[0.8, 3.86, 0, 5.5, ...WARM]], pool: [0.8, 0, 4.6] };
}

export function chalet(wall = 0x8a5a3c) {
  const lit = [
    put(box(6.4, 0.5, 5.4, 0x6b6880, 0x8a879c), 0, 0.25, 0),
    put(box(6, 3, 5, wall, 0xb07a52), 0, 1.9, 0),
    put(prism(6.2, 2.3, 5.2, 0x5a3b2c, 0x7a5236), 0, 3.4, 0),
    put(prism(7.4, 2.75, 6.2, 0xdfe8ff, 0xffffff), 0, 3.42, -0.05),
    put(box(1.1, 2, 0.12, 0xb1302a, 0xe23b2e), 0, 1.5, 2.52),
    put(torus(0.28, 0.08, 0x2f8f5a), 0, 2.0, 2.62),
    put(box(0.8, 1.6, 0.8, 0x8f4a3c, 0xa85a48), 1.7, 5.2, -1.2),
    put(box(1.0, 0.22, 1.0, 0xffffff), 1.7, 6.1, -1.2),
    put(box(2.2, 0.16, 1.4, 0xdfe8ff, 0xffffff), 0, 0.56, 3.1),
  ];
  const glow = [];
  const lights = [];
  const win = (x, y, z, ry) => {
    glow.push(put(box(0.95, 0.95, 0.08, 0xffb84d, 0xffe9a8), x, y, z, 0, ry));
    lit.push(put(box(1.15, 0.1, 0.14, 0x5a3b2c), x, y - 0.52, z, 0, ry));
    lit.push(put(box(0.07, 0.95, 0.12, 0x5a3b2c), x, y, z, 0, ry));
  };
  win(-1.9, 2.1, 2.52, 0);
  win(1.9, 2.1, 2.52, 0);
  win(-3.02, 2.1, 0.4, Math.PI / 2);
  win(3.02, 2.1, 0.4, Math.PI / 2);
  lights.push([-1.9, 2.1, 2.8, 5.5, ...WARM], [1.9, 2.1, 2.8, 5.5, ...WARM]);
  // garland along the gable facing the piste
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = -3.6 + 7.2 * t;
    const y = 3.45 + 2.7 * (1 - Math.abs(t * 2 - 1)) - 0.1;
    glow.push(put(octa(0.13, BULBS[i % 3]), x, y, 3.08));
    lights.push([x, y, 3.1, 1.5, ...bulbRGB[i % 3]]);
  }
  return { lit: merge(lit), glow: merge(glow), lights, porch: [0, 0.7, 3.3], chimney: [1.7, 6.3, -1.2], pool: [0, 5.2, 5.2] };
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

export function giftGeo(body = 0xe23b2e, ribbon = 0xffc531) {
  return merge([
    box(0.5, 0.5, 0.5, body),
    box(0.52, 0.52, 0.12, ribbon),
    box(0.12, 0.52, 0.52, ribbon),
    put(ball(0.1, ribbon), -0.09, 0.3, 0),
    put(ball(0.1, ribbon), 0.09, 0.3, 0),
  ]);
}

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

export function bigTree() {
  const base = spruce(17, 4.6);
  const glow = [put(octa(0.55, 0xffe27a), 0, 17.9, 0, 0, 0, 0, 1, 1.5, 0.5), put(octa(0.55, 0xffe27a), 0, 17.9, 0, 0, 0, Math.PI / 2, 1, 1.5, 0.5)];
  const lights = [[0, 17.9, 0, 14, 1, 0.9, 0.5]];
  for (let i = 0; i < 46; i++) {
    const t = i / 45;
    const a = t * Math.PI * 9;
    const r = 4.3 * (1 - t * 0.86) + 0.15;
    const p = [Math.sin(a) * r, 4.2 + t * 12.6, Math.cos(a) * r];
    glow.push(put(octa(0.2, BULBS[i % 3]), ...p));
    lights.push([...p, 2.2, ...bulbRGB[i % 3]]);
  }
  return { lit: base.lit, glow: merge(glow), lights, pool: [0, 0, 11] };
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
