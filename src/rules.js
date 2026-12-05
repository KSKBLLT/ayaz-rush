import * as THREE from 'three';
import { TRICK, SCORE, SWAG } from './config.js';
import { clamp, fmt } from './util.js';
import { centerX, halfWidth, terrainY } from './course.js';
import { t } from './i18n.js';

const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const Q = ['ok', 'good', 'perfect'];

// Scoring rules, mixed into Game.prototype. Every action feeds one pot:
// the pot times the multiplier is banked after a calm stretch on the snow
// and lost in a wipeout. That is the reason to keep chaining.
export const rules = {
  callbacks() {
    return {
      jump: () => {
        this.audio.sfx('jump');
        this.fx.puff(this.player.x, this.player.y, -this.player.d, 6, 0.5);
      },
      launch: (ramp, q) => {
        this.audio.sfx('launch', q);
        if (q) {
          this.hud.pop(t(q === 2 ? 'launch2' : 'launch1'), 'gold');
          this.comboAdd(q === 2 ? TRICK.perfectLaunch : TRICK.perfectLaunch / 2);
        }
      },
      trickStart: () => this.audio.sfx('whoosh'),
      trick: (type, list) => {
        const flip = type === 'back' || type === 'front';
        const same = list.filter((x) => (x === 'back' || x === 'front') === flip).length;
        const pts = (flip ? TRICK.flip : TRICK.spin) * same;
        const name = flip ? t(type === 'back' ? 't_back' : 't_front') + (same > 1 ? ' ×' + same : '') : String(360 * same);
        this.comboAdd(pts);
        this.hud.pop(name, 'gold', '+' + fmt(pts));
        this.audio.sfx('trick', list.length);
        this.gainSwag(SWAG.gain.trick);
        this.run.bestTrick = Math.max(this.run.bestTrick, pts);
        this.run.tricks++;
      },
      land: (info) => {
        const R = this.run;
        const p = this.player;
        R.grabShown = false;
        if (info.airT < 0.14) return;
        if (info.bail) {
          this.hud.pop(t('bail'), 'red');
          return this.wipeout();
        }
        const big = clamp(info.airT / 1.4, 0, 1);
        this.audio.sfx('land', big);
        this.fx.puff(p.x, p.y, -p.d, 8 + big * 16, 0.6 + big * 0.6);
        this.shake = Math.max(this.shake, 0.25 + big * 0.5);
        let pts = 0;
        if (info.airT > 0.55) pts += Math.round(info.airT * TRICK.airPerSec);
        if (info.grabT > 0.2) pts += Math.round(info.grabT * TRICK.grabPerSec);
        if (info.tricks.length || info.grabT > 0.2) {
          this.hud.pop(t('clean'), '', '+' + fmt(pts));
          this.audio.sfx('clean', info.tricks.length);
          R.firstTrick = true;
        }
        if (pts) this.comboAdd(pts, info.tricks.length > 0);
      },
    };
  },

  addScore(pts) {
    const R = this.run;
    R.score += pts * (R.x2 > 0 ? 2 : 1) * (R.swagT > 0 ? 2 : 1);
  },

  comboAdd(pts, step = true) {
    const R = this.run;
    R.pot += pts;
    if (step) R.mult = Math.min(TRICK.maxMult, R.mult + 1);
    R.mult = Math.max(1, R.mult);
    R.comboT = TRICK.comboHold;
    R.bump = true;
  },

  bank() {
    const R = this.run;
    if (R.pot <= 0) return;
    const total = R.pot * R.mult;
    this.addScore(total);
    R.bestCombo = Math.max(R.bestCombo, total);
    if (R.mult > 1) {
      this.hud.pop('+' + fmt(total), 'big gold', t('banked'));
      this.audio.sfx('bank');
    }
    R.pot = 0;
    R.mult = 0;
  },

  gainSwag(v) {
    const R = this.run;
    if (R.swagT > 0) return;
    R.swag = Math.min(1, R.swag + v);
    if (R.swag >= 1) {
      R.swagT = SWAG.duration;
      this.audio.sfx('swag');
      this.hud.pop(t('swagon'), 'big red');
      this.music.setMode(false, true);
    }
  },

  wipeout() {
    const R = this.run;
    const p = this.player;
    p.crash();
    R.pot = 0;
    R.mult = 0;
    R.crashes++;
    this.audio.sfx('crash');
    this.shake = 1;
    this.fx.puff(p.x, p.y, -p.d, 30, 1.3);
    const lost = Math.min(5, R.mand);
    R.mand -= lost;
    if (lost) this.fx.sparkle(p.x, p.y + 1, -p.d, 1, 0.55, 0.1, lost * 4, 1.2);
  },

  collide(prevD) {
    const p = this.player;
    const R = this.run;
    const hgt = p.y - terrainY(p.x, p.d);
    for (const chunk of this.world.near(p.d, 6, 6)) {
      for (const c of chunk.colliders) {
        if (c.dead) continue;
        const dx = Math.abs(p.x - c.x);
        const dd = Math.abs(p.d - c.d);
        if (dx < c.rx + 0.4 && dd < c.rd + 0.45 && hgt < c.h) {
          if (p.invuln > 0) continue;
          if (c.mesh) {
            c.dead = true;
            c.mesh.visible = false;
            this.fx.puff(c.x, c.y + 1, -c.d, 26, 1.2);
          }
          if (R.shield) {
            R.shield = false;
            p.invuln = 0.9;
            this.audio.sfx('smash');
            this.hud.pop(t('shield'), 'gold');
            this.fx.sparkle(p.x, p.y + 1, -p.d, 0.2, 0.9, 0.8, 20, 1.3);
          } else this.wipeout();
          continue;
        }
        if (!c.near && prevD < c.d && p.d >= c.d && p.crashT <= 0) {
          c.near = true;
          if (dx < c.rx + 0.4) {
            if (!p.grounded) {
              this.comboAdd(SCORE.jumpOver);
              this.hud.pop(t('over'), '', '+' + SCORE.jumpOver);
              this.gainSwag(SWAG.gain.over);
            }
          } else if (dx < c.rx + 1.8 && p.grounded && p.v > 15) {
            this.comboAdd(SCORE.nearMiss, false); // keeps the chain alive, does not raise the multiplier
            this.hud.pop(t('near'), '', '+' + SCORE.nearMiss);
            this.audio.sfx('near');
            this.gainSwag(SWAG.gain.near);
          }
        }
      }
    }
  },

  pickups() {
    const p = this.player;
    const R = this.run;
    const rad = R.magnet > 0 || R.swagT > 0 ? 7 : 1.7;
    for (const chunk of this.world.near(p.d, 8, 12)) {
      let dirty = false;
      for (const m of chunk.mandarins) {
        if (m.taken) continue;
        const dx = m.x - p.x;
        const dy = m.y - (p.y + 0.9);
        const dz = m.d - p.d;
        if (dx * dx + dy * dy * 0.5 + dz * dz > rad * rad) continue;
        m.taken = dirty = true;
        chunk.mandMesh.setMatrixAt(m.k, ZERO);
        R.mand++;
        this.addScore(SCORE.mandarin);
        this.audio.sfx('mandarin');
        this.fx.sparkle(m.x, m.y, -m.d, 1, 0.6, 0.15, 5, 0.7);
      }
      if (dirty) chunk.mandMesh.instanceMatrix.needsUpdate = true;
      for (const u of chunk.powerups) {
        if (u.taken) continue;
        const dx = u.x - p.x;
        const dy = u.y - (p.y + 0.9);
        const dz = u.d - p.d;
        if (dx * dx + dy * dy * 0.5 + dz * dz > 5) continue;
        u.taken = true;
        u.mesh.visible = false;
        if (u.type === 'chai') R.shield = true;
        else if (u.type === 'magnet') R.magnet = 10;
        else R.x2 = 10;
        this.audio.sfx('power');
        this.hud.pop(t('i_' + u.type), 'gold');
        this.fx.sparkle(u.x, u.y, -u.d, 1, 0.85, 0.3, 24, 1.4);
      }
    }
  },

  // the house the rider can hit right now, nearest to the gold stretch first
  houseInRange(side = 0) {
    const p = this.player;
    let best = null;
    for (const chunk of this.world.near(p.d, 10, 40)) {
      for (const h of chunk.houses) {
        if (h.state !== 0 || p.d < h.from || p.d > h.to) continue;
        if (side && h.side === side) return h;
        if (!best || Math.abs(p.d - h.sweet) < Math.abs(p.d - best.sweet)) best = h;
      }
    }
    return best;
  },

  throwGift(side) {
    const R = this.run;
    const p = this.player;
    if (R.throwCd > 0 || p.crashT > 0) return;
    const h = this.houseInRange(side);
    R.throwCd = 0.32;
    R.throwAnim = 0;
    R.throwSide = h ? h.side : side || 1;
    this.audio.sfx('throw');
    const g = this.gifts.find((x) => !x.on) || this.gifts[0];
    g.on = true;
    g.t = 0;
    g.house = h;
    g.air = !p.grounded;
    g.from.set(p.x, p.y + 1.5, -p.d);
    if (h) {
      const off = Math.abs(p.d - h.sweet);
      g.q = off <= 4 ? 2 : off <= 10 ? 1 : 0;
      g.to.copy(h.porch);
      g.dur = 0.5;
      h.state = 1;
    } else {
      // nobody home: the gift lands in the snow by the piste, no penalty
      const d = p.d + 16;
      const x = centerX(d) + R.throwSide * (halfWidth(d) + 3);
      g.to.set(x, terrainY(x, d) + 0.3, -d);
      g.dur = 0.45;
    }
    g.mesh.visible = true;
  },

  updateGifts(dt) {
    for (const g of this.gifts) {
      if (!g.on) continue;
      g.t += dt / g.dur;
      const k = Math.min(1, g.t);
      g.mesh.position.lerpVectors(g.from, g.to, k);
      g.mesh.position.y += Math.sin(k * Math.PI) * 4;
      g.mesh.rotation.set(k * 9, k * 7, 0);
      if (k < 1) continue;
      g.on = false;
      g.mesh.visible = false;
      const h = g.house;
      if (!h) {
        this.fx.puff(g.to.x, g.to.y, g.to.z, 8, 0.6);
        continue;
      }
      const R = this.run;
      h.state = 2;
      h.beacon.visible = false;
      h.decal.visible = false;
      h.cheer = 1.4;
      this.fx.confetti(h.porch.x, h.porch.y + 1, h.porch.z, 46);
      this.fx.sparkle(h.porch.x, h.porch.y + 1.5, h.porch.z, 1, 0.85, 0.3, 20, 1.6);
      this.audio.sfx('deliver', g.q);
      const pts = SCORE.throw[Q[g.q]] * (g.air ? SCORE.airMail : 1);
      this.comboAdd(pts, g.q === 2 || g.air);
      R.gifts++;
      if (g.q === 2) R.perfects++;
      this.gainSwag(SWAG.gain[Q[g.q]]);
      this.hud.pop(t(Q[g.q]), g.q === 2 ? 'gold big' : g.q === 1 ? 'gold' : '', '+' + fmt(pts));
      if (g.air) this.hud.pop(t('airmail'), 'gold');
      const th = t('thanks');
      this.hud.pop(th[(R.gifts + g.q) % th.length], 'small');
    }
  },

  updateHints() {
    const R = this.run;
    const p = this.player;
    const k = this.input.usesKeys ? '_k' : '';
    let h = null;
    if (this.modeId === 'delivery') {
      const d = p.d;
      if (d < 60) h = t('h_steer' + k);
      else if (d < 110) h = t('h_jump' + k);
      else if (d < 165 && !p.grounded) h = t('h_trick' + k);
      else if (d >= 168 && d < 214) h = t('h_throw' + k);
      else if (d >= 250 && d < 292) h = t('h_gold');
      else if (d >= 330 && d < 440) h = t('h_speed' + k);
      else if (d >= 440 && d < 560) h = t('h_goal', { q: R.quota });
      // first flight: time slows so there is room to try a trick
      this.slow = d > 100 && d < 165 && !p.grounded && !R.firstTrick && p.airTricks.length === 0;
    } else if (R.t < 4) h = t('h_steer' + k);
    else if (R.t < 8) h = t(this.modeId === 'free' ? 'h_free' : 'h_trickmode');
    this.hud.hint(this.state === 'play' ? h : null);
  },

  // Rides the course by itself. Runs only with ?auto in the address; it is
  // how the full loop from start to result gets tested without hands.
  autopilot(stick) {
    const p = this.player;
    let want = centerX(p.d + 14) + Math.sin(p.d / 37) * 5;
    for (const chunk of this.world.near(p.d, 0, 34)) {
      for (const c of chunk.colliders) {
        const ahead = c.d - p.d;
        if (c.dead || ahead < 0 || ahead > 30 || c.type === 'fence') continue;
        if (Math.abs(c.x - want) < c.rx + 2.2) want = c.x + (want >= c.x ? 1 : -1) * (c.rx + 2.6);
      }
    }
    stick.x = clamp((want - p.x) / 4, -1, 1);
    stick.y = 0.4;
    const h = this.houseInRange();
    if (h && Math.abs(p.d - h.sweet) < 3) this.throwGift(h.side);
    if (!p.grounded && p.airT > 0.08 && p.vy > 1 && !p.trick && p.airTricks.length < 1) p.tryTrick('spinL');
    if (p.grounded && p.onRamp && p.armT < 0 && p.onRamp.d + p.onRamp.len - p.d < 3) p.jump();
  },
};

export function makeGifts(scene, geo, mat, n = 4) {
  const list = [];
  for (let i = 0; i < n; i++) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    mesh.scale.setScalar(1.3);
    scene.add(mesh);
    list.push({ mesh, on: false, t: 0, dur: 0.5, q: 0, air: false, house: null, from: new THREE.Vector3(), to: new THREE.Vector3() });
  }
  return list;
}
