import * as THREE from 'three';
import { SCORE } from './config.js';
import { fmt } from './util.js';
import { ball } from './geo.js';
import { t } from './i18n.js';

// The Mergen range: a fork lane where time slows down and snowballs knock
// targets off their posts against the clock. A tap throws at the target
// nearest to where the finger landed; Space throws at the nearest one ahead.
const CLOCK = 9; // seconds on the clock, in real time
const FLY = 0.2; // seconds a snowball is in the air
const COOL = 0.12; // seconds between two throws
const v3 = new THREE.Vector3();

export function makeBalls(scene, mat, n = 6) {
  const geo = ball(0.3, 0xcfe6ff, 0xffffff, 8, 6);
  return Array.from({ length: n }, () => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, on: false, t: 0, g: null, from: new THREE.Vector3(), to: new THREE.Vector3() };
  });
}

// Mixed into Game.prototype.
export const mergen = {
  // a range is open: a tap throws a snowball instead of a jump
  aiming() {
    const E = this.run.ev;
    return !!E && E.type === 'mergen' && E.st === 1;
  },

  // once a frame while a range lane is near; rdt is real time, not slowed
  rangeTick(E, rdt) {
    const p = this.player;
    if (E.st === 0 && p.lane === E && p.grounded && p.d >= E.start - 12) {
      E.st = 1;
      E.clock = CLOCK;
      this.hud.pop(t('ev_mergen_go'), 'big gold');
      this.audio.sfx('race');
    } else if (E.st === 1) {
      const sec = Math.ceil(E.clock);
      E.clock -= rdt;
      if (Math.ceil(E.clock) !== sec && sec <= 3) this.audio.sfx('tick');
      if (E.clock <= 0 || E.hits >= E.total || p.d > E.fin || p.lane !== E) E.st = 2;
    }
  },

  shoot(e) {
    const p = this.player;
    if (this.ballT > 0) return;
    let best = null;
    let bestK = Infinity;
    for (const c of this.world.near(p.d, 0, 70)) {
      for (const g of c.shots) {
        if (g.dead || g.aimed || g.d < p.d + 3 || g.d > p.d + 65) continue;
        let k = g.d - p.d;
        if (e && e.sx !== undefined) {
          v3.set(g.x, g.y, -g.d).project(this.camera);
          if (v3.z > 1) continue;
          k = Math.hypot((v3.x * 0.5 + 0.5) * innerWidth - e.sx, (0.5 - v3.y * 0.5) * innerHeight - e.sy);
        }
        if (k < bestK) {
          bestK = k;
          best = g;
        }
      }
    }
    const b = best && this.balls.find((x) => !x.on);
    if (!b) return;
    best.aimed = true;
    this.ballT = COOL;
    const R = this.run;
    R.throwAnim = 0;
    R.throwSide = Math.sign(best.x - p.x) || 1;
    this.rider.handWorld(b.from);
    b.to.set(best.x, best.y, -best.d);
    b.on = true;
    b.t = 0;
    b.g = best;
    b.mesh.visible = true;
    this.audio.sfx('whoosh');
  },

  // snowballs in flight, and the targets they knocked back off their posts
  updateBalls(dt) {
    this.ballT = Math.max(0, (this.ballT || 0) - dt);
    for (const b of this.balls) {
      if (!b.on) continue;
      b.t += dt / FLY;
      const k = Math.min(1, b.t);
      b.mesh.position.lerpVectors(b.from, b.to, k);
      b.mesh.position.y += Math.sin(k * Math.PI) * 0.8;
      if (k < 1) continue;
      b.on = false;
      b.mesh.visible = false;
      this.hitTarget(b.g);
    }
    this.falling = (this.falling || []).filter((g) => {
      g.fall = Math.min(1, g.fall + dt * 4);
      g.mesh.rotation.x = -g.fall * 1.5;
      g.mesh.position.y = g.y - g.fall * 0.6;
      return g.fall < 1;
    });
  },

  hitTarget(g) {
    const R = this.run;
    g.dead = true;
    g.fall = 0;
    this.falling.push(g);
    R.mergen++;
    if (R.ev && R.ev.type === 'mergen') R.ev.hits++;
    this.comboAdd(SCORE.mergen);
    this.gainSwag(0.05);
    this.hud.pop(t('ev_mergen_hit'), 'gold', '+' + fmt(SCORE.mergen));
    this.audio.sfx('knock', R.ev ? R.ev.hits : 1);
    this.fx.puff(g.x, g.y, -g.d, 12, 0.7);
    this.fx.sparkle(g.x, g.y + 0.5, -g.d, 1, 0.85, 0.3, 8, 0.7);
  },
};
