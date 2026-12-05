import { PHYS, TRICK } from './config.js';
import { clamp, damp, TAU } from './util.js';
import { centerX, centerSlope, halfWidth, groundY, rampAt } from './course.js';

const ease = (p) => p * p * (3 - 2 * p);

// Rider physics. Speed is given by the slope; the stick only bends it.
// The game passes callbacks in `on` and reads the state for visuals.
export class Player {
  constructor(on) {
    this.on = on;
    this.reset(20);
  }

  reset(d) {
    this.d = d;
    this.x = centerX(d);
    this.y = groundY(this.x, d);
    this.vx = 0;
    this.v = 0;
    this.vy = 0;
    this.grounded = true;
    this.airT = 0;
    this.trick = null;
    this.queued = null;
    this.airTricks = [];
    this.spinY = 0;
    this.flipX = 0;
    this.grabHeld = false;
    this.grabbing = false;
    this.grabT = 0;
    this.armT = -1; // seconds since a launch was armed
    this.launchQ = 0; // 0 none, 1 good, 2 perfect
    this.ramp = null;
    this.crashT = 0;
    this.invuln = 0;
    this.lean = 0;
    this.offPiste = false;
    this.onRamp = null;
    this.brake = 0;
    this.crouch = 0;
  }

  // jump button or upward flick on the ground
  jump() {
    if (!this.grounded || this.crashT > 0) return false;
    const reach = this.v * PHYS.launchWindow;
    const r = rampAt(this.x, this.d) || rampAt(this.x, this.d + reach * 0.5) || rampAt(this.x, this.d + reach);
    if (r) {
      this.armT = 0; // hold the pop for the lip
      return true;
    }
    this.vy += PHYS.ollie;
    this.leave(null);
    this.on.jump();
    return true;
  }

  tryTrick(type) {
    if (this.grounded || this.crashT > 0) return;
    if (this.trick) this.queued = type;
    else this.start(type);
  }

  start(type) {
    const flip = type === 'back' || type === 'front';
    this.trick = { type, t: 0, dur: flip ? TRICK.flipDur : TRICK.spinDur, flip, dir: type === 'spinL' || type === 'back' ? 1 : -1, y0: this.spinY, x0: this.flipX };
    this.on.trickStart(type);
  }

  leave(ramp) {
    this.grounded = false;
    this.airT = 0;
    this.airTricks = [];
    this.grabT = 0;
    this.ramp = ramp;
  }

  crash() {
    this.crashT = PHYS.crashTime;
    this.invuln = PHYS.crashTime + PHYS.invulnTime;
    this.v = Math.min(this.v, 8);
    this.vx *= 0.3;
    this.trick = this.queued = null;
    this.grabbing = false;
    this.spinY = this.flipX = 0;
    this.armT = -1;
  }

  update(dt, stick, env) {
    const g = PHYS.gravity;
    const base = env.base;
    if (this.invuln > 0) this.invuln -= dt;
    let sx = stick.x;
    let sy = stick.y;
    if (this.crashT > 0) {
      this.crashT -= dt;
      sx = sy = 0;
    }
    if (env.stop) sx = 0;

    // speed along the slope
    if (this.grounded) {
      let target = base * (1 + (sy > 0 ? PHYS.accelBoost * sy : PHYS.brakeCut * sy));
      let rate = sy < 0 ? 2.6 : 0.95;
      if (this.offPiste) {
        target *= 0.62;
        rate = 1.6;
      }
      if (this.crashT > 0) {
        target = 7;
        rate = 3;
      }
      if (env.stop) {
        target = 0;
        rate = 1.5;
      }
      this.v = damp(this.v, target, rate, dt);
      if (env.stop && this.v < 0.6) this.v = 0;
    }
    this.brake = this.grounded && this.crashT <= 0 ? (env.stop ? clamp(this.v / 12, 0, 1) : clamp(-sy, 0, 1)) : 0;
    this.crouch = this.grounded ? clamp(sy, 0, 1) : 0;

    // steering
    const carry = centerSlope(this.d) * this.v * PHYS.carry;
    const maxLat = PHYS.maxLateral * env.turn * (this.grounded ? 1 : 0.4) * clamp(this.v / 14, 0.25, 1);
    this.vx = damp(this.vx, sx * maxLat + carry, this.grounded ? 7 : 2, dt);
    this.lean = clamp((this.vx - carry) / PHYS.maxLateral, -1, 1);
    this.x += this.vx * dt;
    this.d += this.v * dt;

    const u = this.x - centerX(this.d);
    const hw = halfWidth(this.d);
    this.offPiste = Math.abs(u) > hw + 0.5;
    const lim = hw + 5.5;
    if (Math.abs(u) > lim) {
      this.x = centerX(this.d) + Math.sign(u) * lim;
      this.vx = 0;
    }

    const gy = groundY(this.x, this.d);
    if (this.grounded) {
      const r = rampAt(this.x, this.d);
      if (r) this.onRamp = r;
      if (this.armT >= 0) this.armT += dt;
      const fall = this.y + this.vy * dt - 0.5 * g * dt * dt;
      if (gy < fall - 0.03) {
        // the ground dropped away: we are flying
        const lip = this.onRamp && !r && this.d - (this.onRamp.d + this.onRamp.len) < 3 ? this.onRamp : null;
        this.launchQ = 0;
        if (lip) {
          this.vy *= env.air;
          if (this.armT >= 0) {
            this.launchQ = this.armT <= 0.15 ? 2 : 1;
            this.vy += PHYS.perfectLaunch * (this.launchQ === 2 ? 1 : 0.5);
          }
        }
        this.armT = -1;
        this.onRamp = null;
        this.y = fall;
        this.vy -= g * dt;
        this.leave(lip);
        if (lip) this.on.launch(lip, this.launchQ);
      } else {
        const gvy = (gy - this.y) / dt;
        this.vy = this.vy + (gvy - this.vy) * 0.6;
        this.y = gy;
        if (this.armT > 0.5) this.armT = -1;
        if (!r) this.onRamp = null;
      }
    } else {
      this.airT += dt;
      this.vy -= g * dt;
      this.y += this.vy * dt;
      const tr = this.trick;
      if (tr) {
        tr.t += dt;
        const p = Math.min(1, tr.t / tr.dur);
        if (tr.flip) this.flipX = tr.x0 + tr.dir * ease(p) * TAU;
        else this.spinY = tr.y0 + tr.dir * ease(p) * TAU;
        if (p >= 1) this.finishTrick();
      }
      this.grabbing = this.grabHeld && !this.trick && this.airT > 0.12;
      if (this.grabbing) this.grabT += dt;
      if (this.y <= gy) this.land(gy);
    }
  }

  finishTrick() {
    const tr = this.trick;
    this.trick = null;
    this.airTricks.push(tr.type);
    this.on.trick(tr.type, this.airTricks);
    if (this.queued) {
      const q = this.queued;
      this.queued = null;
      this.start(q);
    }
  }

  land(gy) {
    this.y = gy;
    this.grounded = true;
    this.grabbing = false;
    const tr = this.trick;
    let bail = false;
    this.queued = null;
    if (tr) {
      if (tr.t / tr.dur >= TRICK.landGrace) this.finishTrick();
      else bail = true;
    }
    this.trick = this.queued = null;
    this.spinY = this.flipX = 0;
    // keep following the slope, or the next frame reads it as a new drop
    this.vy = (groundY(this.x, this.d + 0.5) - gy) * 2 * this.v;
    this.on.land({ airT: this.airT, tricks: this.airTricks, grabT: this.grabT, launchQ: this.launchQ, ramp: this.ramp, bail });
    this.launchQ = 0;
  }
}
