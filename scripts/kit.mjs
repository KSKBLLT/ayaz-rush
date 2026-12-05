// Bakes models of the Kenney Holiday Kit (CC0) into src/kit-data.js.
// The game opens from disk, where a page cannot fetch files, so the models
// travel inside the bundle: positions as 16-bit integers, one palette index
// per vertex (the kit paints everything from one small colour map).
//
// usage: node scripts/kit.mjs [folder with .glb files and Textures/colormap.png]
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';

const dir = process.argv[2] || 'assets/kenney-holiday-kit';
const names = fs.readdirSync(dir).filter((n) => n.endsWith('.glb')).map((n) => n.slice(0, -4)).sort();

// ---- PNG: 8-bit RGB, RGBA or palette, not interlaced ----
function png(file) {
  const b = fs.readFileSync(file);
  let o = 8;
  let w, h, type, pal;
  const idat = [];
  while (o < b.length) {
    const len = b.readUInt32BE(o);
    const tag = b.toString('ascii', o + 4, o + 8);
    const data = b.subarray(o + 8, o + 8 + len);
    if (tag === 'IHDR') {
      w = data.readUInt32BE(0);
      h = data.readUInt32BE(4);
      type = data[9];
      if (data[8] !== 8 || data[12] !== 0 || ![2, 3, 6].includes(type)) throw new Error('unsupported PNG');
    } else if (tag === 'PLTE') pal = data;
    else if (tag === 'IDAT') idat.push(data);
    o += len + 12;
  }
  const bpp = type === 2 ? 3 : type === 6 ? 4 : 1;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const px = Buffer.alloc(w * h * bpp);
  const stride = w * bpp;
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x++) {
      const v = raw[y * (stride + 1) + 1 + x];
      const a = x >= bpp ? px[y * stride + x - bpp] : 0;
      const up = y ? px[(y - 1) * stride + x] : 0;
      const c = x >= bpp && y ? px[(y - 1) * stride + x - bpp] : 0;
      const pa = Math.abs(up - c), pb = Math.abs(a - c), pc = Math.abs(a + up - 2 * c);
      const pred = f === 0 ? 0 : f === 1 ? a : f === 2 ? up : f === 3 ? (a + up) >> 1 : pa <= pb && pa <= pc ? a : pb <= pc ? up : c;
      px[y * stride + x] = (v + pred) & 255;
    }
  }
  return (u, v) => {
    const x = Math.min(w - 1, Math.max(0, Math.floor(u * w)));
    const y = Math.min(h - 1, Math.max(0, Math.floor(v * h)));
    const i = (y * w + x) * bpp;
    return type === 3 ? (pal[px[i] * 3] << 16) | (pal[px[i] * 3 + 1] << 8) | pal[px[i] * 3 + 2] : (px[i] << 16) | (px[i + 1] << 8) | px[i + 2];
  };
}

// ---- GLB ----
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
function glb(file) {
  const b = fs.readFileSync(file);
  const jl = b.readUInt32LE(12);
  const j = JSON.parse(b.toString('utf8', 20, 20 + jl));
  const bin = b.subarray(20 + jl + 8);
  const read = (ai) => {
    const a = j.accessors[ai];
    const bv = j.bufferViews[a.bufferView];
    const n = SIZE[a.type];
    const get = { 5126: (o) => bin.readFloatLE(o), 5123: (o) => bin.readUInt16LE(o), 5125: (o) => bin.readUInt32LE(o), 5121: (o) => bin[o] }[a.componentType];
    const w = { 5126: 4, 5123: 2, 5125: 4, 5121: 1 }[a.componentType];
    const stride = bv.byteStride || n * w;
    const out = [];
    for (let i = 0; i < a.count; i++) for (let k = 0; k < n; k++) out.push(get((bv.byteOffset || 0) + (a.byteOffset || 0) + i * stride + k * w));
    return out;
  };
  return { j, read };
}

// node transform as a function on a point (translation, rotation, scale; no matrices in this kit)
function xf(node, p) {
  let [x, y, z] = p;
  const s = node.scale || [1, 1, 1];
  x *= s[0]; y *= s[1]; z *= s[2];
  if (node.rotation) {
    const [qx, qy, qz, qw] = node.rotation;
    const ix = qw * x + qy * z - qz * y, iy = qw * y + qz * x - qx * z, iz = qw * z + qx * y - qy * x, iw = -qx * x - qy * y - qz * z;
    x = ix * qw + iw * -qx + iy * -qz - iz * -qy;
    y = iy * qw + iw * -qy + iz * -qx - ix * -qz;
    z = iz * qw + iw * -qz + ix * -qy - iy * -qx;
  }
  const t = node.translation || [0, 0, 0];
  return [x + t[0], y + t[1], z + t[2]];
}

const sample = png(path.join(dir, 'Textures/colormap.png'));
const palette = [];
const palIdx = new Map();
const b64 = (arr) => Buffer.from(arr.buffer, arr.byteOffset, arr.byteLength).toString('base64');
const out = {};
const report = [];

for (const name of names) {
  const { j, read } = glb(path.join(dir, name + '.glb'));
  const tris = []; // [x, y, z, colour] per corner
  const walk = (ni, chain) => {
    const node = j.nodes[ni];
    const here = [node, ...chain];
    if (node.matrix) throw new Error(name + ': node matrix');
    if (node.mesh !== undefined) {
      for (const prim of j.meshes[node.mesh].primitives) {
        const P = read(prim.attributes.POSITION);
        const T = read(prim.attributes.TEXCOORD_0);
        const I = prim.indices !== undefined ? read(prim.indices) : P.map((_, i) => i).filter((i) => i % 3 === 0).map((i) => i / 3);
        for (const i of I) {
          let p = [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]];
          for (const n of here) p = xf(n, p);
          tris.push([...p, sample(T[i * 2], T[i * 2 + 1])]);
        }
      }
    }
    for (const c of node.children || []) walk(c, here);
  };
  for (const ni of j.scenes[j.scene || 0].nodes) walk(ni, []);

  const max = Math.max(...tris.flatMap((t) => [Math.abs(t[0]), Math.abs(t[1]), Math.abs(t[2])]));
  const verts = new Map();
  const pos = [];
  const col = [];
  const idx = [];
  const used = new Map();
  for (const t of tris) {
    if (!palIdx.has(t[3])) palIdx.set(t[3], palette.push(t[3]) - 1);
    const c = palIdx.get(t[3]);
    used.set(t[3], (used.get(t[3]) || 0) + 1);
    const q = [0, 1, 2].map((k) => Math.round((t[k] / max) * 32767));
    const key = q.join(',') + ',' + c;
    if (!verts.has(key)) {
      verts.set(key, col.length);
      pos.push(...q);
      col.push(c);
    }
    idx.push(verts.get(key));
  }
  out[name] = { m: +max.toFixed(5), p: b64(new Int16Array(pos)), c: b64(new Uint8Array(col)), i: b64(new Uint16Array(idx)) };
  const lo = [0, 1, 2].map((k) => Math.min(...tris.map((t) => t[k])).toFixed(2));
  const hi = [0, 1, 2].map((k) => Math.max(...tris.map((t) => t[k])).toFixed(2));
  const cols = [...used].sort((x, y) => y[1] - x[1]).map(([h, n]) => `${h.toString(16).padStart(6, '0')}x${Math.round(n / 3)}`);
  report.push(`${name}: ${col.length} verts, ${idx.length / 3} tris, box ${lo} .. ${hi}, colours ${cols.join(' ')}`);
}

if (palette.length > 255) throw new Error('palette too large');
const js = `// Generated by scripts/kit.mjs from the Kenney Holiday Kit (CC0, www.kenney.nl). Do not edit.
export const PAL = [${palette.map((h) => '0x' + h.toString(16).padStart(6, '0')).join(', ')}];
export const KIT = ${JSON.stringify(out)};
`;
fs.writeFileSync('src/kit-data.js', js);
console.log(report.join('\n'));
console.log(`${names.length} models, ${palette.length} colours, ${(js.length / 1024).toFixed(0)} KB`);
