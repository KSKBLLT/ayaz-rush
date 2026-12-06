import * as THREE from 'three';
import { TRICK, SCORE, SWAG, SUPER_CW, AVAL, ZONES, MODES, TURBO } from './config.js';
import { clamp, lerp, fmt } from './util.js';
import { centerX, halfWidth, terrainY } from './course.js';
import { t } from './i18n.js';

const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const AUTO_LINE = [4, 2, 1, 6, 3, 0, 5, 7]; // the autopilot's order of tricks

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
        this.shake = Math.max(this.shake, 0.3);
        if (q) {
          if (q === 2) this.run.perfects++;
          this.hud.pop(t(q === 2 ? 'launch2' : 'launch1'), 'gold');
          this.comboAdd(q === 2 ? TRICK.perfectLaunch : TRICK.perfectLaunch / 2, false);
        }
      },
      trickStart: () => this.audio.sfx('whoosh'),
      // the ice wall of a lane turns the rider back to the piste
      bump: () => {
        const p = this.player;
        if (this.run.t - (this.bumpAt ?? -9) < 0.4) return; // held into the wall, it knocks once
        this.bumpAt = this.run.t;
        this.audio.sfx('knock', 1);
        this.fx.puff(p.x, p.y + 0.5, -p.d, 8, 0.6);
        this.shake = Math.max(this.shake, 0.2);
      },
      // uses: how many times this very trick was already done in the flight
      trick: (def, grab, uses, count) => {
        const R = this.run;
        const pts = Math.round((TRICK.pts[def.kind] + (grab ? TRICK.grab : 0)) * TRICK.repeat[Math.min(uses, 2)]);
        // only a new trick raises the multiplier: variety is what pays
        this.comboAdd(pts, uses === 0);
        const circle = def.kind === 3;
        this.hud.pop(t('tk_' + def.id) + (grab ? ' + ' + t('t_grab') : ''), circle ? 'big gold' : uses ? '' : 'gold', '+' + fmt(pts));
        this.audio.sfx(circle ? 'circle' : 'trick', count);
        this.gainSwag(SWAG.gain.trick * (circle ? 2 : 1));
        R.bestTrick = Math.max(R.bestTrick, pts);
        R.tricks++;
        if (circle) R.circles++;
        if (grab) R.grabs++;
        R.firstTrick = true;
        // a circle trick is worth two gifts
        if (this.player.ramp) for (let k = 0; k < (circle ? 2 : 1); k++) this.sendGift();
      },
      land: (info) => {
        const p = this.player;
        if (info.airT < 0.14) return;
        if (info.bail) {
          this.hud.pop(t('bail'), 'red');
          return this.wipeout();
        }
        const big = clamp(info.airT / 1.6, 0, 1);
        this.audio.sfx('land', big);
        if (big > 0.55 && info.tricks.length) this.pipeline?.wave(this.rider.root.position, this.camera, big);
        this.fx.puff(p.x, p.y, -p.d, 8 + big * 16, 0.6 + big * 0.6);
        this.shake = Math.max(this.shake, 0.25 + big * 0.5);
        const kinds = new Set(info.tricks).size;
        this.run.bestLine = Math.max(this.run.bestLine, kinds);
        let pts = 0;
        if (info.airT > 0.55) pts += Math.round(info.airT * TRICK.airPerSec);
        if (info.grabT > 0.2) pts += Math.round(info.grabT * TRICK.grabPerSec);
        pts += TRICK.variety[Math.min(kinds, TRICK.variety.length - 1)];
        if (info.tricks.length || info.grabT > 0.2) {
          this.hud.pop(kinds > 1 ? t('line', { n: kinds }) : t('clean'), kinds > 1 ? 'gold big' : '', '+' + fmt(pts));
          this.audio.sfx('clean', info.tricks.length);
        }
        if (pts) this.comboAdd(pts, false);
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
    this.pipeline?.wave(this.rider.root.position, this.camera, 1.3);
    this.shake = 1;
    this.fx.puff(p.x, p.y, -p.d, 30, 1.3);
    const lost = Math.min(5, R.cookies);
    R.cookies -= lost;
    if (lost) this.fx.sparkle(p.x, p.y + 1, -p.d, 0.9, 0.65, 0.3, lost * 4, 1.2);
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
        if (dx < c.rx + 0.25 && dd < c.rd + 0.3 && hgt < c.h) {
          if (p.invuln > 0 && R.turbo <= 0) continue;
          if (R.turbo > 0 && !c.mesh) continue; // the samovar run goes through what it cannot break
          if (c.mesh) {
            c.dead = true;
            c.mesh.visible = false;
            this.fx.puff(c.x, c.y + 1, -c.d, 26, 1.2);
          }
          if (R.turbo > 0) {
            this.audio.sfx('smash');
            this.addScore(SCORE.nearMiss);
          } else if (R.shield) {
            R.shield = false;
            p.invuln = 0.9;
            this.audio.sfx('smash');
            this.hud.pop(t('shield'), 'gold');
            this.fx.sparkle(p.x, p.y + 1, -p.d, 1, 1, 1, 20, 1.3);
          } else this.wipeout();
          continue;
        }
        if (!c.near && prevD < c.d && p.d >= c.d && p.crashT <= 0) {
          c.near = true;
          if (dx < c.rx + 0.4) {
            if (!p.grounded && !p.ramp) {
              this.comboAdd(SCORE.jumpOver);
              this.hud.pop(t('over'), '', '+' + SCORE.jumpOver);
              this.gainSwag(SWAG.gain.over);
            }
          } else if (dx < c.rx + 1.8 && p.grounded && p.v > 15) {
            this.comboAdd(SCORE.nearMiss, false); // keeps the chain alive, does not raise the multiplier
            R.nears++;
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
    const rad = R.magnet > 0 || R.swagT > 0 ? 7 : 1.9;
    for (const chunk of this.world.near(p.d, 8, 12)) {
      let dirty = false;
      for (const m of chunk.cookies) {
        if (m.taken) continue;
        const dx = m.x - p.x;
        const dy = m.y - (p.y + 0.9);
        const dz = m.d - p.d;
        if (dx * dx + dy * dy * 0.5 + dz * dz > rad * rad) continue;
        m.taken = dirty = true;
        chunk.cookieMesh.setMatrixAt(m.k, ZERO);
        R.cookies++;
        R.cookiesAll++;
        this.addScore(SCORE.cookie);
        this.audio.sfx('cookie');
        this.fx.sparkle(m.x, m.y, -m.d, 1, 0.8, 0.45, 5, 0.7);
      }
      if (dirty) chunk.cookieMesh.instanceMatrix.needsUpdate = true;
      for (const u of chunk.powerups) {
        if (u.taken) continue;
        const dx = u.x - p.x;
        const dy = u.y - (p.y + 0.9);
        const dz = u.d - p.d;
        if (dx * dx + dy * dy * 0.5 + dz * dz > 5) continue;
        u.taken = true;
        u.mesh.visible = false;
        if (u.type === 'milk') R.shield = true;
        else if (u.type === 'magnet') R.magnet = 10;
        else if (u.type === 'samovar') R.turbo = TURBO.time;
        else if (u.type === 'bell') this.aval.push(AVAL.bell);
        else R.x2 = 10;
        this.audio.sfx('power');
        this.hud.pop(t('i_' + u.type), 'gold');
        this.fx.sparkle(u.x, u.y, -u.d, 1, 0.85, 0.3, 24, 1.4);
      }
    }
  },

  // The avalanche: where it is, what it does to the picture, and the catch.
  chase(dt, zi) {
    const A = this.aval;
    if (!A.on) return;
    const R = this.run;
    const p = this.player;
    const delivery = this.modeId === 'delivery';
    const moving = delivery ? p.d > AVAL.hold || R.t > AVAL.holdMax : R.t > AVAL.holdT;
    const F = AVAL.freePace;
    const pace = (delivery ? lerp(AVAL.pace[0], AVAL.pace[1], clamp(p.d / MODES.delivery.len, 0, 1)) : lerp(F[0], F[1], clamp(p.d / F[2], 0, 1))) * this.hero().aval;
    if (moving && !R.chased) {
      R.chased = true;
      this.hud.zone(t('av_small'), t('av_big'));
      this.audio.sfx('zone');
    }
    // The delivery clock is the avalanche's own: when the three minutes are
    // out it comes down at full pace and no rider stays ahead of it for long.
    if (delivery && R.timeLeft <= 0 && !R.late) {
      R.late = true;
      this.hud.zone(t('av_late_s'), t('av_big'));
      this.audio.sfx('alarm');
    }
    const gap = A.update(dt, p, R.late ? ZONES[zi].base * AVAL.late : moving ? ZONES[zi].base * pace : 0, this.camera);
    const n = A.near;
    this.audio.rumble(n);
    if (n > 0.3) this.shake = Math.max(this.shake, (n - 0.3) * 0.6);
    this.hud.avalanche(gap, gap < AVAL.warn, gap < AVAL.hot);
    if (gap < AVAL.hot && !R.close) {
      R.close = true;
      this.hud.pop(t('av_close'), 'red');
      this.audio.sfx('alarm');
    }
    // let it breathe down your neck and ride away: that is worth points
    if (R.close && gap > AVAL.warn - 5) {
      R.close = false;
      R.escapes++;
      this.comboAdd(SCORE.escape, false);
      this.hud.pop(t('av_escape'), 'gold', '+' + fmt(SCORE.escape));
      this.gainSwag(0.2);
    }
    if (gap <= 0) {
      p.crash();
      R.pot = R.mult = 0;
      this.shake = 1.4;
      this.audio.sfx('crash');
      this.fx.puff(p.x, p.y, -p.d, 60, 2.4);
      this.hud.flash();
      this.finishRun('avalanche');
    }
  },

  // A trick off a kicker sends a gift to a house ahead, the one that has had
  // the fewest so far. No button: the tricks are the delivery.
  sendGift() {
    const R = this.run;
    const p = this.player;
    let h = null;
    for (const chunk of this.world.near(p.d, 0, 130)) {
      for (const c of chunk.houses) {
        if (c.d < p.d + 14 || c.d > p.d + 130) continue;
        if (!h || c.got < h.got || (c.got === h.got && c.d < h.d)) h = c;
      }
    }
    const g = this.gifts.find((x) => !x.on) || this.gifts[0];
    g.on = true;
    g.t = 0;
    g.house = h;
    g.from.set(p.x, p.y + 1.4, -p.d);
    if (h) {
      h.got++;
      g.to.copy(h.porch);
    } else {
      // no house in reach: the gift sails over the trees to the village below
      const d = p.d + 90;
      const side = R.gifts % 2 ? 1 : -1;
      const x = centerX(d) + side * (halfWidth(d, side) + 20);
      g.to.set(x, terrainY(x, d) + 1, -d);
    }
    g.dur = clamp(g.from.distanceTo(g.to) / 75, 0.55, 1.3);
    g.mesh.visible = true;
    R.throwAnim = 0;
    R.throwSide = g.to.x < p.x ? -1 : 1;
    R.gifts++;
    this.addScore(SCORE.gift);
    this.gainSwag(SWAG.gain.gift);
    this.audio.sfx('throw');
    if (R.quota && R.gifts === R.quota) {
      this.hud.pop(t('quota_done'), 'big gold');
      this.audio.sfx('bank');
    }
  },

  updateGifts(dt) {
    for (const g of this.gifts) {
      if (!g.on) continue;
      g.t += dt / g.dur;
      const k = Math.min(1, g.t);
      g.mesh.position.lerpVectors(g.from, g.to, k);
      g.mesh.position.y += Math.sin(k * Math.PI) * 7 * g.dur;
      g.mesh.rotation.set(k * 9, k * 7, 0);
      if (k < 1) continue;
      g.on = false;
      g.mesh.visible = false;
      const h = g.house;
      if (!h) continue;
      h.cheer = 1.4;
      this.fx.confetti(h.porch.x, h.porch.y + 1, h.porch.z, 30);
      this.audio.sfx('deliver', 1);
      const th = t('thanks');
      if (h.got === 1) this.hud.pop(th[this.run.gifts % th.length], 'small');
    }
  },

  updateHints() {
    const R = this.run;
    const p = this.player;
    const k = this.input.usesKeys ? '_k' : '';
    let h = this.eventHint();
    if (h) this.slow = this.aiming(); // the range slows time down
    else if (this.modeId === 'delivery') {
      const d = p.d;
      if (d < 62) h = t('h_steer' + k);
      else if (d < 112 && p.grounded) h = t('h_jump' + k);
      else if (d < 200 && !p.grounded) h = t('h_trick' + k);
      else if (d >= 170 && d < 250) h = t('h_gift');
      else if (d >= 250 && d < 420) h = t((p.grounded ? 'h_combo' : 'h_circle') + k);
      else if (d >= 420 && d < 520) h = t('h_speed' + k);
      else if (d >= 520 && d < 640) h = t('h_goal', { q: R.quota });
      else if (d >= 640 && d < 800 && this.hero().glide < 1) h = t('h_glide' + k);
      // first flight: time slows so there is room to try a trick
      this.slow = d > 100 && d < 200 && !p.grounded && !R.firstTrick;
    } else if (R.t < 4) h = t('h_steer' + k);
    else if (R.t < 9) h = t('h_trick' + k);
    else if (R.t < 13) h = t(this.modeId === 'free' ? 'h_free' : 'h_trickmode');
    else if (R.t < 18 && this.hero().glide < 1) h = t('h_glide' + k);
    this.hud.hint(this.state === 'play' ? h : null);
  },

  // Rides the course by itself. Runs only with ?auto in the address; it is
  // how the full loop from start to result gets tested without hands.
  autopilot(stick) {
    const p = this.player;
    let want = this.aim() ?? centerX(p.d + 14) + Math.sin(p.d / 37) * 5;
    for (const chunk of this.world.near(p.d, 0, 34)) {
      for (const c of chunk.colliders) {
        const ahead = c.d - p.d;
        if (c.dead || ahead < 0 || ahead > 30) continue;
        if (Math.abs(c.x - want) < c.rx + 2.2) want = c.x + (want >= c.x ? 1 : -1) * (c.rx + 2.6);
      }
    }
    stick.x = clamp((want - p.x) / 4, -1, 1);
    stick.y = this.run.ev && this.run.ev.st === 1 && this.run.ev.type === 'baige' ? 1 : 0.4; // flat out in a race
    if (this.aiming()) this.shoot(null);
    if (p.grounded && p.onRamp && p.armT < 0 && p.onRamp.d + p.onRamp.len - p.d < 3) p.jump();
    if (!p.grounded && !p.trick && p.airT > 0.1) {
      const n = AUTO_LINE[p.airTricks.length % AUTO_LINE.length];
      p.grabHeld = p.airTricks.length % 3 === 2;
      // a circle trick now and then, when the flight is long enough for it
      p.tryTrick(p.airTricks.length === 2 && p.timeToLand() > 1.1 ? SUPER_CW : n);
    }
  },
};

export function makeGifts(scene, geo, mat, n = 8) {
  const list = [];
  for (let i = 0; i < n; i++) {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.visible = false;
    mesh.scale.setScalar(2);
    scene.add(mesh);
    list.push({ mesh, on: false, t: 0, dur: 0.5, house: null, from: new THREE.Vector3(), to: new THREE.Vector3() });
  }
  return list;
}
