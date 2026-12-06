import { PHYS, TRICK, TRICKS } from './config.js';
import { clamp, damp, TAU } from './util.js';
import { centerX, centerSlope, halfWidth, groundY, terrainY, rampAt, laneNear, laneU, laneWall } from './course.js';

const ease = (p) => p * p * (3 - 2 * p);
const AXES = TRICKS.map(({ axis: [x, y, z] }) => {
  const l = Math.hypot(x, y, z);
  return [x / l, y / l, z / l];
});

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
    this.trick = null; // { n, t, dur, grab }
    this.queued = -1;
    this.airTricks = []; // ids done in this flight, in order
    this.axis = AXES[0];
    this.angle = 0;
    this.grabHeld = false;
    this.grabbing = false;
    this.grabT = 0;
    this.armT = -1; // seconds since a launch was armed
    this.launchQ = 0; // 0 none, 1 good, 2 perfect
    this.ramp = null; // the kicker this flight started from
    this.crashT = 0;
    this.invuln = 0;
    this.lean = 0;
    this.offPiste = false;
    this.onRamp = null;
    this.brake = 0;
    this.crouch = 0;
    this.dive = false;
    this.light = 1; // share of gravity on the way down
    this.hop = null; // a throw from a fork kicker across onto the lane: { L, u0, t, T }
    this.lane = null; // the lane whose shelf the rider is on
  }

  // A fork kicker throws the rider sideways onto the shelf of its lane: the
  // flight is carried across so that it comes down in the middle of the lane.
  hopOnto() {
    const L = laneNear(this.d, this.d + 60);
    if (!L) return;
    const g = PHYS.airGravity;
    let T = 2;
    for (let s = 0.1; s < 4; s += 0.05) {
      const d = this.d + this.v * s;
      if (this.y + this.vy * s - 0.5 * g * s * s <= terrainY(centerX(d) + laneU(L, d), d)) {
        T = s;
        break;
      }
    }
    this.hop = { L, u0: this.x - centerX(this.d), t: 0, T: T * 0.7 };
  }

  // a kicker under the board or close enough ahead that a press now is held for its lip
  rampAhead() {
    const reach = this.v * PHYS.launchWindow;
    return rampAt(this.x, this.d) || rampAt(this.x, this.d + reach * 0.5) || rampAt(this.x, this.d + reach);
  }

  // On a kicker the press is held for the lip; on flat snow it is a hop.
  jump() {
    if (!this.grounded || this.crashT > 0) return false;
    if (this.rampAhead()) {
      this.armT = 0;
      return true;
    }
    this.vy += PHYS.ollie;
    this.leave(null);
    this.on.jump();
    return true;
  }

  // seconds until the snow, by stepping the arc ahead
  // (up to the top of the arc at full gravity, then down at the rider's own)
  timeToLand() {
    const g = this.ramp ? PHYS.airGravity : PHYS.gravity;
    const up = Math.max(0, this.vy / g);
    const top = this.y + this.vy * up - 0.5 * g * up * up;
    const v1 = this.vy - g * up;
    for (let s = 0.04; s < 4; s += 0.04) {
      const y = s <= up ? this.y + this.vy * s - 0.5 * g * s * s : top + v1 * (s - up) - 0.5 * g * this.light * (s - up) ** 2;
      if (y <= groundY(this.x + this.vx * s, this.d + this.v * s)) return s;
    }
    return 4;
  }

  // A trick that cannot be brought round before the snow does not start.
  // A late press near the ground is a slip of the thumb, not a wish to fall.
  canStart(n) {
    return this.timeToLand() >= TRICK.dur[TRICKS[n].kind] * TRICK.landGrace + 0.06;
  }

  // n is an index into TRICKS. A trick that has started is always brought
  // round; the next one waits its turn, and a circle keeps its place in line.
  tryTrick(n) {
    if (this.grounded || this.crashT > 0) return;
    if (this.trick) {
      if (this.queued < 0 || TRICKS[this.queued].kind !== 3) this.queued = n;
      return;
    }
    if (this.canStart(n)) this.start(n);
  }

  start(n) {
    this.trick = { n, t: 0, dur: TRICK.dur[TRICKS[n].kind], grab: this.grabHeld };
    this.axis = AXES[n];
    this.angle = 0;
    this.on.trickStart(n);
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
    this.trick = null;
    this.queued = -1;
    this.grabbing = false;
    this.angle = 0;
    this.armT = -1;
  }

  update(dt, stick, env) {
    const base = env.base;
    if (this.invuln > 0) this.invuln -= dt;
    let sx = stick.x;
    let sy = stick.y;
    if (this.crashT > 0) {
      this.crashT -= dt;
      sx = sy = 0;
    }
    // in the air the stick belongs to the tricks
    if (env.stop || !this.grounded) sx = 0;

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
    const maxLat = PHYS.maxLateral * env.turn * clamp(this.v / 14, 0.25, 1);
    this.vx = damp(this.vx, sx * maxLat + carry, this.grounded ? 9 : 2, dt);
    this.lean = clamp((this.vx - carry) / PHYS.maxLateral, -1, 1);
    this.x += this.vx * dt;
    this.d += this.v * dt;
    const H = this.hop;
    if (H) {
      H.t += dt;
      const nx = centerX(this.d) + H.u0 + (laneU(H.L, this.d) - H.u0) * ease(Math.min(1, H.t / H.T));
      this.vx += (nx - this.x) / dt; // what the carry adds, so the board turns toward the lane
      this.x = nx;
    }
    // the wall along a shelf: from the piste the only way up is the hop
    const W = laneWall(this.d);
    if (this.lane && (this.d > this.lane.d + this.lane.len || (this.x - centerX(this.d)) * this.lane.side < halfWidth(this.d))) this.lane = null;
    if (W && !H && this.lane !== W) {
      const e = halfWidth(this.d) - 1.2;
      if ((this.x - centerX(this.d)) * W.side > e) {
        this.x = centerX(this.d) + W.side * e;
        if (this.vx * W.side > 0) {
          this.vx = -W.side * 3;
          this.on.bump();
        }
      }
    }

    const u = this.x - centerX(this.d);
    const hw = halfWidth(this.d, u < 0 ? -1 : 1);
    this.offPiste = Math.abs(u) > hw + 0.5;
    // The bank leans the rider back to the piste before the hard stop:
    // houses and lamp posts stand just beyond it.
    const over = Math.abs(u) - (hw + 1);
    if (over > 0) this.vx -= Math.sign(u) * over * 60 * dt;
    const lim = hw + 4;
    if (Math.abs(u) > lim) {
      this.x = centerX(this.d) + Math.sign(u) * lim;
      this.vx = 0;
    }

    const gy = groundY(this.x, this.d);
    if (this.grounded) {
      const g = PHYS.gravity;
      const r = rampAt(this.x, this.d);
      if (r) this.onRamp = r;
      if (this.armT >= 0) this.armT += dt;
      const fall = this.y + this.vy * dt - 0.5 * g * dt * dt;
      if (gy < fall - 0.03) {
        // the ground dropped away: we are flying
        const lip = this.onRamp && !r && this.d - (this.onRamp.d + this.onRamp.len) < 3 ? this.onRamp : null;
        this.launchQ = 0;
        if (lip) {
          // The throw is set by the kicker, not by the frame it happened on:
          // the same kicker always gives the same flight, so it can be learned.
          const slope = terrainY(this.x, this.d + 0.5) - terrainY(this.x, this.d - 0.5);
          const lift = ((1.6 * lip.h) / lip.len) * Math.min(this.v, PHYS.rampSpeed);
          this.vy = slope * this.v + (lift + PHYS.rampPop) * env.air;
          if (this.armT >= 0) {
            this.launchQ = this.armT <= 0.16 ? 2 : 1;
            this.vy += PHYS.perfectLaunch * (this.launchQ === 2 ? 1 : 0.5);
          }
          if (lip.hop) this.hopOnto();
        }
        this.armT = -1;
        this.onRamp = null;
        this.y = lip ? this.y + this.vy * dt : fall;
        if (!lip) this.vy -= g * dt;
        this.leave(lip);
        if (lip) this.on.launch(lip, this.launchQ);
      } else {
        // Riding onto a kicker from the side is a step up of metres in one frame.
        // Unclamped, that step became a launch into the sky.
        const gvy = clamp((gy - this.y) / dt, -60, 14);
        this.vy = this.vy + (gvy - this.vy) * 0.6;
        this.y = gy;
        if (this.armT > 0.5) this.armT = -1;
        if (!r) this.onRamp = null;
      }
    } else {
      this.airT += dt;
      // a lighter rider comes down slower than she went up, slower still in a grab
      this.light = env.fall * (this.grabbing ? env.glide : 1);
      this.vy -= (this.ramp ? PHYS.airGravity : PHYS.gravity) * (this.vy < 0 ? this.light : 1) * dt;
      this.y += this.vy * dt;
      const tr = this.trick;
      // with no trick turning, the stick held up is a tuck: speed for the landing
      this.dive = !tr && sy > 0.3 && this.crashT <= 0;
      if (this.dive) this.v = damp(this.v, base * (1 + PHYS.accelBoost * sy), 1.4, dt);
      if (tr) {
        tr.t += dt;
        tr.grab ||= this.grabHeld;
        const p = Math.min(1, tr.t / tr.dur);
        if (TRICKS[tr.n].kind === 3) {
          // two turns while the axis itself walks a circle
          const a = p * TAU * AXES[tr.n][1];
          this.axis = [Math.cos(a) * 0.62, AXES[tr.n][1] * 0.78, Math.sin(a) * 0.62];
          this.angle = ease(p) * TAU * 2;
        } else this.angle = ease(p) * TAU;
        if (p >= 1) this.finishTrick();
      }
      this.grabbing = this.grabHeld && this.airT > 0.12;
      if (this.grabbing && !this.trick) this.grabT += dt;
      if (this.y <= gy) this.land(gy);
    }
  }

  finishTrick() {
    const tr = this.trick;
    this.trick = null;
    this.angle = 0;
    const id = TRICKS[tr.n].id + (tr.grab ? '+' : '');
    const uses = this.airTricks.filter((x) => x === id).length;
    this.airTricks.push(id);
    this.on.trick(TRICKS[tr.n], tr.grab, uses, this.airTricks.length);
    if (this.queued >= 0) {
      const q = this.queued;
      this.queued = -1;
      if (this.canStart(q)) this.start(q);
    }
  }

  land(gy) {
    this.y = gy;
    this.grounded = true;
    if (this.hop) {
      const L = this.hop.L;
      this.hop = null;
      if ((this.x - centerX(this.d)) * L.side > halfWidth(this.d)) this.lane = L;
    }
    this.grabbing = false;
    this.dive = false;
    const tr = this.trick;
    let bail = false;
    this.queued = -1;
    if (tr) {
      if (tr.t / tr.dur >= TRICK.landGrace) this.finishTrick();
      else bail = true;
    }
    this.trick = null;
    this.queued = -1;
    this.angle = 0;
    // keep following the slope, or the next frame reads it as a new drop
    this.vy = (groundY(this.x, this.d + 0.5) - gy) * 2 * this.v;
    this.on.land({ airT: this.airT, tricks: this.airTricks, grabT: this.grabT, launchQ: this.launchQ, ramp: this.ramp, bail });
    this.launchQ = 0;
    this.ramp = null;
  }
}
