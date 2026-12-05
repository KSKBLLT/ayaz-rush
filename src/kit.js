import * as THREE from 'three';
import { KIT, PAL } from './kit-data.js';

// Models of the Kenney Holiday Kit (CC0), unpacked into the game's own kind
// of geometry: faceted and vertex-coloured, so they merge with the built
// props and take the same three-tone light and ink outline.
const bin = (s, T) => new T(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer);
const LIN = PAL.map((h) => new THREE.Color(h));
const raw = new Map();

function load(name) {
  if (!raw.has(name)) {
    const k = KIT[name];
    raw.set(name, { p: bin(k.p, Int16Array), c: bin(k.c, Uint8Array), i: bin(k.i, Uint16Array), m: k.m / 32767 });
  }
  return raw.get(name);
}

function geo(pos, col) {
  if (!pos.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

// scale: metres per kit unit. isGlow(hex): faces of that colour leave the lit
// geometry for a second one that is drawn unlit (lamp glass, ornaments).
export function kit(name, scale = 1, isGlow) {
  const { p, c, i, m } = load(name);
  const k = m * scale;
  const pos = [[], []];
  const col = [[], []];
  for (let t = 0; t < i.length; t += 3) {
    const g = isGlow && isGlow(PAL[c[i[t]]]) ? 1 : 0;
    for (let n = 0; n < 3; n++) {
      const v = i[t + n];
      pos[g].push(p[v * 3] * k, p[v * 3 + 1] * k, p[v * 3 + 2] * k);
      col[g].push(LIN[c[v]].r, LIN[c[v]].g, LIN[c[v]].b);
    }
  }
  return { lit: geo(pos[0], col[0]), glow: geo(pos[1], col[1]) };
}
