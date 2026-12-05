import { CHUNK, MODES, ZONES } from './config.js';
import { rng, clamp } from './util.js';

// Pure data: which obstacles, kickers, houses and pickups a chunk holds.
// Positions use u (metres from the piste centreline) and d (metres downhill).
const LOOP = 4200;

export function zoneIndex(d, modeId) {
  const dd = modeId === 'delivery' ? d : ((d % LOOP) + LOOP) % LOOP;
  let z = 0;
  for (let i = 0; i < ZONES.length; i++) if (dd >= ZONES[i].from) z = i;
  return z;
}

export function difficulty(d, modeId) {
  if (modeId === 'delivery') return clamp(d / MODES.delivery.len, 0, 1);
  if (modeId === 'trick') return 0.35;
  return clamp(d / 6000, 0, 0.85);
}

export function chunkKind(i, modeId, seed) {
  if (i <= 0) return i === 0 ? 'start' : 'empty';
  if (modeId === 'delivery') {
    const end = MODES.delivery.len / CHUNK;
    if (i === end) return 'finish';
    if (i > end) return 'empty';
    if (i === end - 1) return 'calm';
    if (i < 4) return 'tutorial';
  }
  const v = rng(seed * 31 + i * 104729)();
  const zone = zoneIndex(i * CHUNK, modeId);
  const rampChance = modeId === 'trick' ? 0.7 : 0.44 + (zone === 1 ? 0.1 : 0);
  if (v < rampChance * 0.4) return 'bigramp';
  if (v < rampChance) return 'ramp';
  return 'mix';
}

// Kickers come in two sizes. Both are wide: hitting one should not be the hard part.
const kicker = (u, d, big) => ({ u, d, len: big ? 14 : 9, w: big ? 10 : 8, h: big ? 4.6 : 2.4, big });

// cookies along the flight line off a kicker
function arc(P, u, lip, big) {
  const n = big ? 9 : 6;
  const span = big ? 52 : 36;
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) / n;
    P.cookies.push({ u, d: lip + 3 + span * t, h: 1.5 + (big ? 10 : 6) * Math.sin(Math.PI * t) });
  }
}

const OBST = [
  ['rock', 'snowman', 'rock'],
  ['tree', 'tree', 'rock'],
  ['snowman', 'tree', 'snowman'],
];

export function planChunk(i, modeId, seed) {
  const kind = chunkKind(i, modeId, seed);
  const P = { i, kind, obstacles: [], ramps: [], houses: [], cookies: [], powerups: [] };
  const d0 = i * CHUNK;
  const r = rng(seed * 131 + i * 7919 + 17);
  const zone = zoneIndex(d0, modeId);
  const diff = difficulty(d0, modeId);
  const cookie = (u, d, h = 0) => P.cookies.push({ u, d, h });
  const obst = (type, u, d, w) => P.obstacles.push({ type, u, d, w });
  const kinds = OBST[zone];

  if (kind === 'empty' || kind === 'finish') return P;

  if (kind === 'start') {
    for (let k = 0; k < 9; k++) cookie(5 * Math.sin(k * 0.8), d0 + 34 + k * 5);
    return P;
  }
  if (kind === 'calm') {
    for (let k = 0; k < 12; k++) cookie(4 * Math.sin(k * 0.6), d0 + 10 + k * 5);
    return P;
  }

  // The first 320 m teach the whole game: a kicker, houses that get the
  // gifts, one thing to steer around, then a big kicker to try a line on.
  if (kind === 'tutorial') {
    if (i === 1) {
      P.ramps.push(kicker(0, d0 + 22, false));
      for (let k = 0; k < 4; k++) cookie(0, d0 + 2 + k * 5);
      arc(P, 0, d0 + 31, false);
    } else if (i === 2) {
      P.houses.push({ side: -1, d: d0 + 30, kind: 'chalet' }, { side: 1, d: d0 + 58, kind: 'yurt' });
      obst('snowman', -4, d0 + 46);
      for (let k = 0; k < 6; k++) cookie(5, d0 + 26 + k * 5);
    } else {
      P.ramps.push(kicker(0, d0 + 6, true));
      arc(P, 0, d0 + 20, true);
      P.houses.push({ side: -1, d: d0 + 44, kind: 'yurt' }, { side: 1, d: d0 + 70, kind: 'chalet' });
    }
    return P;
  }

  const type = () => r.pick(kinds);

  if (kind === 'ramp' || kind === 'bigramp') {
    // nothing stands in the landing: the rest of the chunk is clear
    const big = kind === 'bigramp';
    const u = r.range(-5, 5);
    P.ramps.push(kicker(u, d0 + 6, big));
    arc(P, u, d0 + 6 + (big ? 14 : 9), big);
    if (big && r.chance(0.75)) P.powerups.push({ u, d: d0 + 46, h: 7, type: r.pick(['milk', 'magnet', 'x2']) });
  } else {
    const prev = chunkKind(i - 1, modeId, seed);
    for (let s = 0; s < 2; s++) {
      const ds = d0 + 6 + s * 38;
      if (s === 0 && (prev === 'ramp' || prev === 'bigramp')) {
        pattern.open(P, ds, r, diff, cookie, obst, type);
        continue;
      }
      const w = { open: 1.5 - diff, slalom: 1, wall: 0.3 + diff * 0.7, cluster: 0.7, hop: 0.45, power: 0.25 };
      let total = 0;
      for (const k in w) total += w[k];
      let pick = r() * total;
      let name = 'open';
      for (const k in w) {
        pick -= w[k];
        if (pick <= 0) {
          name = k;
          break;
        }
      }
      pattern[name](P, ds, r, diff, cookie, obst, type);
    }
  }

  // houses
  let count = 0;
  if (modeId === 'delivery') count = i % 2 ? 1 : 2;
  else count = i % 2;
  const side = r.chance(0.5) ? 1 : -1;
  const hk = () => (r.chance(zone === 1 ? 0.2 : 0.5) ? 'yurt' : 'chalet');
  if (count === 1) P.houses.push({ side, d: d0 + r.range(34, 60), kind: hk() });
  if (count === 2) {
    P.houses.push({ side, d: d0 + 34, kind: hk() });
    P.houses.push({ side: -side, d: d0 + 70, kind: hk() });
  }
  return P;
}

const pattern = {
  open(P, ds, r, diff, cookie) {
    const u0 = r.range(-6, 6);
    const amp = r.range(2, 5);
    for (let k = 0; k < 7; k++) cookie(u0 + amp * Math.sin(k * 0.9), ds + 2 + k * 4.6);
  },
  slalom(P, ds, r, diff, cookie, obst, type) {
    const n = 3 + (diff > 0.6 ? 1 : 0);
    let side = r.chance(0.5) ? 1 : -1;
    for (let k = 0; k < n; k++) {
      const d = ds + 2 + k * (32 / n);
      obst(type(), side * r.range(2.5, 7.5), d);
      cookie(-side * 4.5, d);
      side = -side;
    }
  },
  wall(P, ds, r, diff, cookie, obst, type) {
    const lanes = [-10, -5, 0, 5, 10];
    const open = new Set([r.int(0, 4)]);
    if (diff < 0.8) open.add(r.int(0, 4));
    lanes.forEach((u, k) => {
      if (open.has(k)) for (let j = 0; j < 3; j++) cookie(u, ds + 10 + j * 8);
      else obst(type(), u + r.range(-0.8, 0.8), ds + 18 + r.range(-1.5, 1.5));
    });
  },
  cluster(P, ds, r, diff, cookie, obst, type) {
    const n = 2 + Math.round(diff * 2);
    const placed = [];
    for (let k = 0; k < n * 4 && placed.length < n; k++) {
      const u = r.range(-11, 11);
      const d = ds + r.range(2, 32);
      if (placed.some((p) => Math.abs(p.u - u) < 4.5 && Math.abs(p.d - d) < 9)) continue;
      placed.push({ u, d });
      obst(type(), u, d);
    }
    const u0 = r.range(-8, 8);
    for (let k = 0; k < 4; k++) {
      const d = ds + 4 + k * 7;
      if (!placed.some((p) => Math.abs(p.u - u0) < 2.5 && Math.abs(p.d - d) < 3)) cookie(u0, d);
    }
  },
  hop(P, ds, r, diff, cookie, obst, type) {
    const u0 = r.range(-5, 5);
    obst('fence', u0, ds + 18, 7);
    obst(type(), u0 - 6.5, ds + 18);
    obst(type(), u0 + 6.5, ds + 18);
    [0.5, 1.5, 2.1, 1.5, 0.5].forEach((h, k) => cookie(u0, ds + 12 + k * 3, h));
  },
  power(P, ds, r, diff, cookie, obst) {
    const u0 = r.range(-7, 7);
    P.powerups.push({ u: u0, d: ds + 18, h: 0.4, type: r.pick(['milk', 'magnet', 'x2']) });
    obst('rock', u0 - 3.4, ds + 18);
    obst('rock', u0 + 3.4, ds + 18);
    for (let k = 0; k < 3; k++) cookie(u0, ds + 4 + k * 4);
  },
};
