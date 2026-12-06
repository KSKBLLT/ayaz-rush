import { CHUNK, MODES, ZONES } from './config.js';
import { rng, clamp, lerp } from './util.js';
import { halfWidth } from './course.js';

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

// A fork with a mini-game in its side lane. Delivery has two, free ride has
// one every 1300 m. opts.want: the mini-game a letter in hand asks for; it
// comes first, the others follow in turn.
export const EVENTS = ['asyk', 'ring', 'baige', 'mergen'];
export const LANE = { len: 216, w: 14, chunks: 3 };
export function eventAt(i, modeId, seed, opts = {}) {
  if (modeId === 'trick') return null;
  let k = 0;
  let i0;
  if (modeId === 'delivery') {
    const r = rng(seed * 53 + 11);
    const a = 9 + r.int(0, 3);
    const b = 25 + r.int(0, 8);
    k = i >= b ? 1 : 0;
    i0 = k ? b : a;
  } else {
    k = Math.max(0, Math.floor((i - 9) / 16));
    i0 = 9 + k * 16;
  }
  if (i < i0 || i >= i0 + LANE.chunks) return null;
  const base = opts.want ? EVENTS.indexOf(opts.want) : rng(seed * 71 + 5).int(0, EVENTS.length - 1);
  return { type: EVENTS[(base + k) % EVENTS.length], i0, part: i - i0, side: rng(seed * 71 + k * 1013 + 9).chance(0.5) ? 1 : -1 };
}

// Arches to ride through. A delivery has exactly MODES.delivery.arches of
// them: one in every chunk the forks leave free, and the rest handed out as
// a second arch to chunks drawn by the seed.
const hash = (seed, i) => rng(seed * 57 + i * 9973)();
const isRamp = (k) => k === 'ramp' || k === 'bigramp';
// a kicker right after a kicker: the rider may still be flying where its first arch would stand
const twoRamps = (i, modeId, seed) => isRamp(chunkKind(i, modeId, seed)) && isRamp(chunkKind(i - 1, modeId, seed));
const room = (i, modeId, seed, opts) => {
  const e = eventAt(i, modeId, seed, opts);
  if (e) return e.part ? 0 : 1;
  return eventAt(i - 1, modeId, seed, opts) || twoRamps(i, modeId, seed) ? 1 : 2;
};
const memo = { key: '', two: null, find: -1 };
function layout(modeId, seed, opts) {
  const key = modeId + '|' + seed + '|' + (opts.want || '') + (opts.hard ? '|hard' : '');
  if (memo.key === key) return memo;
  const end = MODES.delivery.len / CHUNK;
  let one = 0;
  const wide = [];
  for (let i = 0; i < end; i++) {
    const n = room(i, modeId, seed, opts);
    if (n) one++;
    if (n === 2 && i >= 4) wide.push(i);
  }
  wide.sort((a, b) => hash(seed, a) - hash(seed, b));
  memo.key = key;
  memo.two = new Set(wide.slice(0, MODES.delivery.arches - one));
  // the thing a letter asks to find lies in a quiet chunk well down the piste
  const quiet = wide.filter((i) => i >= 14 && i <= 40 && !memo.two.has(i) && chunkKind(i, modeId, seed) === 'mix');
  memo.find = quiet.length ? quiet[Math.floor(hash(seed, 777) * quiet.length)] : 20;
  return memo;
}
function archCount(i, modeId, seed, opts) {
  const n = room(i, modeId, seed, opts);
  if (modeId !== 'delivery') return Math.min(n, hash(seed, i) < 0.3 ? 2 : 1);
  if (i < 0 || i >= MODES.delivery.len / CHUNK) return 0;
  return Math.min(n, i >= 4 && layout(modeId, seed, opts).two.has(i) ? 2 : 1);
}
// the chunk where the lost thing lies
export function findChunk(modeId, seed, opts = {}) {
  if (modeId === 'delivery') return layout(modeId, seed, opts).find;
  for (let i = 12 + (seed % 5); i < 40; i++) if (chunkKind(i, modeId, seed) === 'mix' && room(i, modeId, seed, opts) === 2 && archCount(i, modeId, seed, opts) === 1) return i;
  return -1;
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
  if (v >= rampChance) return 'mix';
  // a kicker at the mouth of a fork would throw the rider past the lane, and
  // a flight off one just before it would come down on the fork kicker
  const e = eventAt(i, modeId, seed) || eventAt(i + 1, modeId, seed);
  if (e && !e.part) return 'mix';
  // the flight off a big kicker ends in the next chunk, so that one starts clear
  if ((modeId === 'delivery' && i === 4) || chunkKind(i - 1, modeId, seed) === 'bigramp') return 'mix';
  return v < rampChance * 0.4 ? 'bigramp' : 'ramp';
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

// a place for an arch or a pickup near (u, d) that no obstacle crowds
function spot(P, u, d, w, lo = w / 2 - 13, hi = 13 - w / 2, shifts = [0, -4, 4, -8]) {
  for (const dd of shifts) {
    const free = (x) => !P.obstacles.some((o) => Math.abs(o.d - d - dd) < 7 && Math.abs(o.u - x) < w / 2 + (o.w ? o.w / 2 : 1.3));
    for (let k = 0; k < 14; k++) {
      const x = u + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 1.5;
      if (x >= lo && x <= hi && free(x)) return { u: x, d: d + dd, w };
    }
  }
  return { u: clamp(u, lo, hi), d, w };
}

// Every arch can be reached from the one before it: the sideways step is
// held to a share of the distance between them. tails: the last arch at or
// before each chunk, so the rule also holds across chunk borders.
const tails = { key: '', at: new Map() };
const REACH = 0.3;
function chain(P, i, modeId, seed, pool, opts) {
  const key = modeId + '|' + seed + '|' + (opts.want || '') + (opts.hard ? '|hard' : '');
  if (tails.key !== key) {
    tails.key = key;
    tails.at.clear();
  }
  if (i > 0 && !tails.at.has(i - 1)) planChunk(i - 1, modeId, seed, pool, opts);
  let prev = tails.at.get(i - 1) || null;
  for (const a of P.arches) {
    // after an arch that is flown through, the steering starts where the flight ends
    const lim = prev ? Math.max(2.5, REACH * (a.d - (prev.land || prev.d))) : 99;
    if (prev && Math.abs(a.u - prev.u) > lim) Object.assign(a, spot(P, prev.u + Math.sign(a.u - prev.u) * lim, a.d, a.w, prev.u - lim, prev.u + lim, [0]));
    prev = a;
  }
  tails.at.set(i, prev);
  // where no free place was left, the arch wins and the obstacle goes
  P.obstacles = P.obstacles.filter((o) => !P.arches.some((a) => !a.tall && Math.abs(o.d - a.d) < 6 && Math.abs(o.u - a.u) < a.w / 2 + (o.w ? o.w / 2 : 1)));
}

export function planChunk(i, modeId, seed, pool = ['milk'], opts = {}) {
  const kind = chunkKind(i, modeId, seed);
  const P = { i, kind, obstacles: [], ramps: [], houses: [], cookies: [], powerups: [], arches: [], find: null, event: eventAt(i, modeId, seed, opts) };
  const d0 = i * CHUNK;
  const r = rng(seed * 131 + i * 7919 + 17);
  const zone = zoneIndex(d0, modeId);
  // the Snow Maiden's night is a quarter further along in how hard it is
  const diff = Math.min(1, difficulty(d0, modeId) + (opts.hard ? 0.25 : 0));
  const cookie = (u, d, h = 0) => P.cookies.push({ u, d, h });
  const obst = (type, u, d, w) => P.obstacles.push({ type, u, d, w });
  const kinds = OBST[zone];

  if (kind === 'empty' || kind === 'finish') {
    chain(P, i, modeId, seed, pool, opts);
    return P;
  }

  // Arches narrow as the run goes on. want: where the chunk would like one,
  // in riding order; the count decides how many of them stand.
  const want = [];
  const aw = Math.round(lerp(9.5, 6.5, diff) * 2) / 2 - (opts.hard ? 0.5 : 0);
  const arches = () => {
    const n = archCount(i, modeId, seed, opts);
    // back from a fork, or maybe still in the air off the last kicker: the arch stands late
    const late = (!P.event && !!eventAt(i - 1, modeId, seed, opts)) || twoRamps(i, modeId, seed);
    // tall: an arch just past the lip of a kicker, where every flight off it
    // still passes. from: the middle of that kicker; land: where the flight ends.
    for (const [u, d, tall, from, land] of late ? want.slice(n ? -1 : 9) : want.slice(0, n)) P.arches.push(tall ? { u, d, w: tall + 1, tall, from, land } : spot(P, u, d, kind === 'tutorial' || kind === 'start' ? 10 : aw));
    chain(P, i, modeId, seed, pool, opts);
    if (opts.find && want[1] && i === findChunk(modeId, seed, opts)) P.find = spot(P, want[1][0], want[1][1], 3);
    return P;
  };

  if (kind === 'start') {
    for (let k = 0; k < 9; k++) cookie(5 * Math.sin(k * 0.8), d0 + 34 + k * 5);
    want.push([0, d0 + 58]);
    return arches();
  }
  if (kind === 'calm') {
    for (let k = 0; k < 12; k++) cookie(4 * Math.sin(k * 0.6), d0 + 10 + k * 5);
    want.push([2.7, d0 + 30], [1.2, d0 + 65]);
    return arches();
  }

  // The first 320 m teach the whole game: a kicker, houses that get the
  // gifts, one thing to steer around, then a big kicker to try a line on.
  if (kind === 'tutorial') {
    if (i === 1) {
      P.ramps.push(kicker(0, d0 + 22, false));
      for (let k = 0; k < 4; k++) cookie(0, d0 + 2 + k * 5);
      arc(P, 0, d0 + 31, false);
      want.push([0, d0 + 12]);
    } else if (i === 2) {
      P.houses.push({ side: -1, d: d0 + 30, kind: 'chalet' }, { side: 1, d: d0 + 58, kind: 'yurt' });
      obst('snowman', -4, d0 + 46);
      for (let k = 0; k < 6; k++) cookie(5, d0 + 26 + k * 5);
      want.push([5, d0 + 40]);
    } else {
      want.push([0, d0 + 1]);
      P.ramps.push(kicker(0, d0 + 6, true));
      arc(P, 0, d0 + 20, true);
      P.houses.push({ side: -1, d: d0 + 44, kind: 'yurt' }, { side: 1, d: d0 + 70, kind: 'chalet' });
    }
    return arches();
  }

  const type = () => r.pick(kinds);

  if (kind === 'ramp' || kind === 'bigramp') {
    // nothing stands in the landing: the rest of the chunk is clear
    const big = kind === 'bigramp';
    const u = r.range(-5, 5);
    P.ramps.push(kicker(u, d0 + 6, big));
    arc(P, u, d0 + 6 + (big ? 14 : 9), big);
    if (big && r.chance(0.75)) P.powerups.push({ u, d: d0 + 46, h: 7, type: r.pick(pool) });
    want.push([u, d0 + 1], big ? [u, d0 + 26, 13, d0 + 13, d0 + 100] : [u, d0 + 21, 9, d0 + 10.5, d0 + 78]);
  } else {
    const prev = chunkKind(i - 1, modeId, seed);
    for (let s = 0; s < 2; s++) {
      const ds = d0 + 6 + s * 38;
      const mouth = P.event && !P.event.part;
      if (s === 0 && (mouth || isRamp(prev))) {
        // a flight may end here, or the rider is on the way into a lane: the
        // arch stands late on the line, or early on the side of the lane
        const late = pattern.open(P, ds, r, diff, cookie, obst, type).slice(2);
        if (mouth) {
          // the kicker that throws the rider across onto the shelf of the lane, an arch in front of it
          const ku = P.event.side * (halfWidth(d0 + 14) - 5);
          P.ramps.push({ u: ku, d: d0 + 8, len: 12, w: 7, h: 3.2, big: false, hop: P.event.side });
          want.push([ku, d0 + 3]);
        } else want.push(late);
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
      want.push(pattern[name](P, ds, r, diff, cookie, obst, type, pool).slice(0, 2));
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
  return arches();
}

// Each pattern returns the spot on its safe line where an arch can stand.
const pattern = {
  open(P, ds, r, diff, cookie) {
    const u0 = r.range(-6, 6);
    const amp = r.range(2, 5);
    for (let k = 0; k < 7; k++) cookie(u0 + amp * Math.sin(k * 0.9), ds + 2 + k * 4.6);
    return [u0 + amp * Math.sin(2.7), ds + 15.8, u0 + amp * Math.sin(5.4), ds + 29.6];
  },
  slalom(P, ds, r, diff, cookie, obst, type) {
    const n = 3 + (diff > 0.6 ? 1 : 0);
    let side = r.chance(0.5) ? 1 : -1;
    const first = side;
    for (let k = 0; k < n; k++) {
      const d = ds + 2 + k * (32 / n);
      obst(type(), side * r.range(2.5, 7.5), d);
      cookie(-side * 4.5, d);
      side = -side;
    }
    return [first * 4.5, ds + 2 + 32 / n];
  },
  wall(P, ds, r, diff, cookie, obst, type) {
    const lanes = [-10, -5, 0, 5, 10];
    const open = new Set([r.int(0, 4)]);
    if (diff < 0.8) open.add(r.int(0, 4));
    lanes.forEach((u, k) => {
      if (open.has(k)) for (let j = 0; j < 3; j++) cookie(u, ds + 10 + j * 8);
      else obst(type(), u + r.range(-0.8, 0.8), ds + 18 + r.range(-1.5, 1.5));
    });
    return [clamp(lanes[[...open][0]], -8, 8), ds + 4];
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
    return [u0, ds + 18];
  },
  hop(P, ds, r, diff, cookie, obst, type) {
    const u0 = r.range(-5, 5);
    obst('fence', u0, ds + 18, 7);
    obst(type(), u0 - 6.5, ds + 18);
    obst(type(), u0 + 6.5, ds + 18);
    [0.5, 1.5, 2.1, 1.5, 0.5].forEach((h, k) => cookie(u0, ds + 12 + k * 3, h));
    return [u0, ds + 4];
  },
  power(P, ds, r, diff, cookie, obst, type, pool) {
    const u0 = r.range(-7, 7);
    P.powerups.push({ u: u0, d: ds + 18, h: 0.4, type: r.pick(pool) });
    obst('rock', u0 - 3.4, ds + 18);
    obst('rock', u0 + 3.4, ds + 18);
    for (let k = 0; k < 3; k++) cookie(u0, ds + 4 + k * 4);
    return [u0, ds + 6];
  },
};
