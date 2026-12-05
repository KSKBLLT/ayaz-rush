import * as THREE from 'three';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

// All props are vertex-coloured, non-indexed geometry so a whole chunk of
// scenery merges into one draw call.
const cA = new THREE.Color();
const cB = new THREE.Color();

export function paint(g, a, b = a) {
  g.computeBoundingBox();
  const pos = g.attributes.position;
  const { min, max } = g.boundingBox;
  const h = Math.max(1e-6, max.y - min.y);
  const col = new Float32Array(pos.count * 3);
  cA.set(a);
  cB.set(b);
  for (let i = 0; i < pos.count; i++) {
    const t = (pos.getY(i) - min.y) / h;
    col[i * 3] = cA.r + (cB.r - cA.r) * t;
    col[i * 3 + 1] = cA.g + (cB.g - cA.g) * t;
    col[i * 3 + 2] = cA.b + (cB.b - cA.b) * t;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

function prep(g, a, b) {
  const n = g.index ? g.toNonIndexed() : g;
  n.deleteAttribute('uv');
  return paint(n, a, b);
}

export const box = (w, h, d, a, b) => prep(new THREE.BoxGeometry(w, h, d), a, b);
export const cyl = (rt, rb, h, seg, a, b) => prep(new THREE.CylinderGeometry(rt, rb, h, seg), a, b);
export const cone = (r, h, seg, a, b) => prep(new THREE.ConeGeometry(r, h, seg), a, b);
export const ball = (r, a, b, ws = 8, hs = 6) => prep(new THREE.SphereGeometry(r, ws, hs), a, b);
export const ico = (r, a, b) => prep(new THREE.IcosahedronGeometry(r, 0), a, b);
export const octa = (r, a, b) => prep(new THREE.OctahedronGeometry(r, 0), a, b);
export const torus = (r, t, a, arc = Math.PI * 2) => prep(new THREE.TorusGeometry(r, t, 5, 12, arc), a);
// triangular prism lying along Z, apex up: w wide, h tall, len long
export const prism = (w, h, len, a, b) => {
  const g = new THREE.CylinderGeometry(1, 1, len, 3);
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0.5, 0);
  g.scale(w / 1.732, h / 1.5, 1);
  const n = prep(g, a, b);
  n.computeVertexNormals();
  return n;
};

export const flat = (g) => {
  g.computeVertexNormals();
  return g;
};

const m4 = new THREE.Matrix4();
const q = new THREE.Quaternion();
const e = new THREE.Euler();
const v3 = new THREE.Vector3();
const s3 = new THREE.Vector3();

export function put(g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  e.set(rx, ry, rz);
  q.setFromEuler(e);
  m4.compose(v3.set(x, y, z), q, s3.set(sx, sy, sz));
  g.applyMatrix4(m4);
  return g;
}

export const matrix = (x, y, z, ry = 0, s = 1) => {
  e.set(0, ry, 0);
  q.setFromEuler(e);
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s, s, s));
};

export const merge = (list) => mergeGeometries(list, false);

// Free-form quads for ramps, decals and ribbons. a-b-c-d counter-clockwise.
export class QuadBuilder {
  constructor() {
    this.p = [];
    this.c = [];
  }
  quad(a, b, c, d, color) {
    cA.set(color);
    for (const v of [a, b, c, a, c, d]) {
      this.p.push(v[0], v[1], v[2]);
      this.c.push(cA.r, cA.g, cA.b);
    }
    return this;
  }
  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals();
    return g;
  }
}
