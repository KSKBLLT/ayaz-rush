import * as THREE from 'three';
import { CHUNK, PHYS, ZONES } from './config.js';
import { centerX, centerSlope, halfWidth, terrainY, laneNear, laneU, addLane } from './course.js';
import { LANE, zoneIndex } from './spawner.js';
import * as P from './props.js';
import * as G from './gates.js';
import { matrix, put, box } from './geo.js';

const SIGN = { asyk: 'АСЫҚ АТУ', ring: 'ШАҢЫРАҚ', baige: 'БӘЙГЕ', mergen: 'МЕРГЕН' };
const TOTAL = { asyk: 7, ring: 3, baige: 1, mergen: 8 };
// The rider comes down on the shelf of a lane 60 to 80 m past its mouth, by
// how well the fork kicker was taken, so what the lane holds starts after that.
const KICK = 90; // ring game: the kicker starts this far into the lane
const vTmp = new THREE.Vector3();
const KH = 4.6; // height and length of that kicker
const KL = 14;

// How high over the snow the rider is `dd` metres past the lip of the lane
// kicker, for a launch of middling quality at the pace of the zone.
function flight(x, lip, dd, v) {
  const slope = terrainY(x, lip + 0.5) - terrainY(x, lip - 0.5);
  const vy = slope * v + ((1.6 * KH) / KL) * Math.min(v, PHYS.rampSpeed) + PHYS.rampPop + PHYS.perfectLaunch / 2;
  const t = dd / v;
  return terrainY(x, lip) + KH + vy * t - 0.5 * PHYS.airGravity * t * t - terrainY(x, lip + dd);
}

// Mixed into World.prototype: arches, the thing a letter asks to find, and
// the side lanes with their mini-games.
export const extras = {
  initExtras() {
    this.bits = { mark: G.archMark(), ring: G.shanyrak(), target: G.target(), asyk: [G.asyk(), G.asyk(0xe2553f, 0xff8a6a)], lost: { hat: G.LOST.hat(), mitten: G.LOST.mitten() }, beam: G.beam() };
    this.rival = new THREE.Mesh(G.rival(), this.matLit);
    this.rival.castShadow = true;
    this.rival.visible = false;
    this.scene.add(this.rival);
  },

  // The fork a chunk belongs to joins the course before anything is placed,
  // so the terrain and the banks are built around it.
  openLane(ev) {
    const d = ev.i0 * CHUNK;
    if (!laneNear(d + 1)) addLane({ d, len: LANE.len, side: ev.side, w: LANE.w, type: ev.type, chunk: ev.i0 + LANE.chunks - 1, start: d + 76, fin: d + 182, hits: 0, total: TOTAL[ev.type] });
    return laneNear(d + 1);
  },

  // What stands in the part of a lane that this chunk covers. Kickers and
  // cookies go into the plan and are built with the rest.
  laneItems(plan, L) {
    const d0 = plan.i * CHUNK;
    const here = (o) => o.d >= d0 && o.d < d0 + CHUNK;
    const u = (d) => laneU(L, d);
    const it = { flags: [], ice: [], targets: [], rings: [], shots: [] };
    for (let d = L.d + 10; d <= L.d + L.len - 40; d += 12) it.flags.push({ d });
    for (let d = L.d + 6; d <= L.d + L.len - 40; d += 2.4) it.ice.push({ d });
    const cookies = [];
    if (L.type === 'ring') {
      // three hoops in a row right off the lip, where every launch still flies the same line
      const k = L.d + KICK;
      const uk = u(k + KL / 2);
      const x = centerX(k + KL / 2) + uk;
      const v = ZONES[zoneIndex(k, this.modeId)].base * 1.1;
      const h = (dd) => flight(x, k + KL, dd, v);
      if (here({ d: k })) plan.ramps.push({ u: uk, d: k, len: KL, w: 9, h: KH, big: true, lane: true });
      // the flight bends with the piste, though less than the piste does
      const fx = (dd) => x + PHYS.carry * (centerX(k + KL + dd) - centerX(k + KL));
      for (const dd of [8, 16, 24]) it.rings.push({ x: fx(dd), d: k + KL + dd, h: h(dd) + 0.9 });
      for (let dd = 4; dd < 50 && h(dd) > 1; dd += 6) cookies.push({ u: fx(dd) - centerX(k + KL + dd), d: k + KL + dd, h: h(dd) });
    } else if (L.type === 'mergen') {
      // targets on posts along both banks of the lane, on the ice wall and on the far side
      for (let k = 0; k < L.total; k++) {
        const d = L.d + 86 + k * 10;
        const edge = halfWidth(d) + (k % 2 ? 2.2 : LANE.w + 2.5);
        it.shots.push({ u: L.side * edge, d, h: 2.3 + (k % 3) * 0.7 });
      }
    } else if (L.type === 'asyk') {
      for (let k = 0; k < L.total; k++) it.targets.push({ u: u(L.d + 84 + k * 13) + 2.8 * Math.sin(k * 1.7), d: L.d + 84 + k * 13, k });
    } else for (let d = L.start + 8; d < L.fin; d += 8) cookies.push({ u: u(d), d, h: 0 });
    plan.cookies.push(...cookies.filter(here));
    for (const k in it) it[k] = it[k].filter(here);
    return it;
  },

  buildExtras(plan, chunk, { group, place, lit, lights, X }, L, it) {
    const mesh = (geo, mat, x, y, d, s = 1) => {
      const m = new THREE.Mesh(geo, mat);
      m.userData.shared = true;
      m.position.set(x, y, -d);
      m.scale.setScalar(s);
      group.add(m);
      return m;
    };
    for (const a of plan.arches) {
      // an arch over a kicker stands in line with it, not with the piste
      const x = X(a.u, a.from || a.d);
      const proto = G.arch(a.w, a.tall);
      place(proto, x, a.d);
      const top = terrainY(x, a.d) + proto.top;
      chunk.arches.push({ x, d: a.d, w: a.w, top, done: false, mark: mesh(this.bits.mark, this.matGlow, x, top - 1.6, a.d) });
    }
    if (plan.find && this.opts.find) {
      const x = X(plan.find.u, plan.find.d);
      const y = terrainY(x, plan.find.d) + 1.3;
      const d = plan.find.d;
      chunk.find = { x, y, d, item: this.opts.find, taken: false, gone: false, mesh: mesh(this.bits.lost[this.opts.find], this.matGlow, x, y, d, 2.3), beam: mesh(this.bits.beam, this.matGlow, x, y, d) };
      lights.push([x, y + 0.6, -d, 8, 1, 0.85, 0.4]);
    }
    if (!L) return;
    const side = L.side;
    if (plan.event.part === 0) {
      // the board at the mouth of the lane
      const d = L.d + 6;
      const x = X(side * (halfWidth(d, side) + 6), d);
      const y = terrainY(x, d);
      const s = P.signMesh('fork-' + L.type + side, [SIGN[L.type], side > 0 ? '> > >' : '< < <'], 9, 4.5, ['#ffc531', '#171a46', '#e23b2e']);
      s.position.set(x, y + 6, -d);
      s.rotation.y = side > 0 ? -0.5 : 0.5;
      s.userData.shared = true;
      group.add(s);
      lit.push(P.posts(6, 5).applyMatrix4(matrix(x, y - 0.5, -d - 0.15, s.rotation.y)));
      if (L.type === 'baige') {
        this.rival.visible = true;
        this.rival.userData = { lane: L, d: L.start + 14, v: 0 };
        this.moveRival(0);
      }
    }
    // the wall of ice blocks along the edge of the shelf, pennants over it
    for (const f of it.flags) place(this.proto.flag, X(side * (halfWidth(f.d) + 3.4), f.d), f.d, side > 0 ? 0 : Math.PI, 0.55);
    for (const b of it.ice) {
      const x = X(side * (halfWidth(b.d) + 2.2), b.d);
      const k = Math.round((b.d - L.d) / 2.4);
      lit.push(put(box(0.9, 1 + (k % 3) * 0.18, 2.1, 0x8fc8f0, k % 2 ? 0xdff4ff : 0xbfe6ff), x, terrainY(x, b.d) + 0.25, -b.d, 0, -Math.atan(centerSlope(b.d))));
    }
    for (const g of it.targets) {
      const x = X(g.u, g.d);
      const y = terrainY(x, g.d);
      chunk.targets.push({ x, y, d: g.d, dead: false, mesh: mesh(this.bits.asyk[g.k % 3 === 1 ? 1 : 0], this.matGlow, x, y - 0.1, g.d, 1.5) });
    }
    for (const g of it.shots) {
      const x = X(g.u, g.d);
      const ground = terrainY(x, g.d);
      const y = ground + g.h;
      lit.push(put(G.pole(g.h), x, ground + g.h / 2 - 0.4, -g.d));
      chunk.shots.push({ x, y, d: g.d, dead: false, aimed: false, mesh: mesh(this.bits.target, this.matGlow, x, y, g.d) });
    }
    for (const g of it.rings) {
      const x = g.x;
      const ground = terrainY(x, g.d);
      const y = ground + g.h;
      for (const k of [-1, 1]) lit.push(put(G.pole(g.h + 0.6), x + k * (G.RING + 0.3), ground + g.h / 2 - 0.3, -g.d));
      chunk.rings.push({ x, y, d: g.d, done: false, mesh: mesh(this.bits.ring, this.matGlow, x, y, g.d) });
      lights.push([x, y + G.RING, -g.d, 4, 1, 0.8, 0.3]);
    }
    if (L.type === 'baige') {
      for (const [d, key, text] of [[L.start, 'baige-go', 'БӘЙГЕ'], [L.fin, 'baige-fin', 'МӘРЕ']]) {
        if (d < plan.i * CHUNK || d >= (plan.i + 1) * CHUNK) continue;
        const x = X(laneU(L, d), d);
        const y = terrainY(x, d);
        lit.push(P.posts(LANE.w - 2, 6.5).applyMatrix4(matrix(x, y - 0.5, -d)));
        const s = P.signMesh(key, [text], LANE.w - 2, 2, ['#e23b2e', '#fff3dc', '#171a46']);
        s.position.set(x, y + 5.2, -d);
        s.userData.shared = true;
        group.add(s);
      }
    }
  },

  // the racing sleigh keeps to the middle of its lane
  moveRival(dt) {
    const r = this.rival.userData;
    if (!this.rival.visible || !r.lane) return;
    r.d += r.v * dt;
    const x = centerX(r.d) + laneU(r.lane, r.d);
    this.rival.position.set(x, terrainY(x, r.d) + Math.abs(Math.sin(r.d * 0.9)) * 0.12, -r.d);
    this.rival.rotation.y = -Math.atan(centerX(r.d + 1) + laneU(r.lane, r.d + 1) - x);
  },

  // marks and lost things turn so they catch the eye
  animate(c, t) {
    for (const a of c.arches) if (!a.done) a.mark.rotation.y = t * 2.2 + a.d;
    if (c.find && !c.find.taken) {
      c.find.mesh.rotation.y = t * 1.8;
      c.find.mesh.position.y = c.find.y + Math.sin(t * 3) * 0.25;
    }
  },

  finish(group, lit, glow, lights, d0, r, pools) {
    this.gate(group, lit, glow, lights, d0, 'finish', ['ФИНИШ', 'МЕДЕУ · 1691 м']);
    const X = (u, d) => centerX(d) + u;
    const place = (proto, u, d, ry, s = 1) => {
      const x = X(u, d);
      const m = matrix(x, terrainY(x, d) - 0.3, -d, ry, s);
      lit.push(proto.lit.clone().applyMatrix4(m));
      if (proto.glow) glow.push(proto.glow.clone().applyMatrix4(m));
      for (const l of proto.lights || []) {
        vTmp.set(l[0], l[1], l[2]).applyMatrix4(m);
        lights.push([vTmp.x, vTmp.y, vTmp.z, l[3], l[4], l[5], l[6]]);
      }
      if (proto.pool) {
        vTmp.set(proto.pool[0], 0, proto.pool[1]).applyMatrix4(m);
        pools.push([vTmp.x, vTmp.z, proto.pool[2] * s, d]);
      }
    };
    place(this.proto.bigTree, 0, d0 + 96, 0);
    place(this.proto.yurt, -13, d0 + 62, 0.9);
    place(this.proto.chalet[0], 13, d0 + 58, -0.9);
    place(this.proto.chalet[1], -15, d0 + 30, 0.8);
    place(this.proto.yurt, 15, d0 + 28, -0.9);
    for (const side of [-1, 1]) place(this.proto.guard, side * (halfWidth(d0) + 1.2), d0 + 2.5, side * -0.5);
    place(this.proto.deer, -5.2, d0 + 90, 2.5);
    place(this.proto.deer, -7.4, d0 + 92.5, 2.9);
    place(this.proto.sled, -6.8, d0 + 95.5, 2.7);
    for (let k = 0; k < 16; k++) {
      const side = k % 2 ? 1 : -1;
      const d = d0 + 8 + k * 4.2;
      place({ lit: r.pick(this.proto.npc) }, side * r.range(8, 10.5), d, side > 0 ? -1.2 : 1.2);
    }
    this.garland(d0 + 40, 7, lit, glow, lights, 2);
    this.garland(d0 + 74, 7, lit, glow, lights, 4);
  },
};
