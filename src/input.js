import { clamp } from './util.js';

// One finger is a floating joystick: sideways steers, up speeds up, down
// brakes. A second finger (or a quick tap) jumps, and held in the air it grabs.
// In the air the stick picks tricks: every new direction is a new trick, and
// a full circle of the stick is a trick of its own.
// Keyboard: WASD or arrows for the stick, Space to jump and to grab; four
// arrows tapped round the clock are the circle.
import { SUPER_CW, SUPER_CCW } from './config.js';

const DIR = { KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0], KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1] };
const SETTLE = 60; // ms to wait for a second key, so two keys make a diagonal
const octant = (x, y) => (Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8;
const QUAD = { 1: 0, 256: 1, '-1': 2, '-256': 3 }; // right, up, left, down
const CIRCLE = Math.PI * 1.7; // the sweep that counts as a full circle
const REST = 70; // ms the thumb stays in a direction before it gives a trick

export class Input {
  constructor(el, viz) {
    this.stick = { x: 0, y: 0 };
    this.events = [];
    this.grab = false;
    this.enabled = false;
    this.viz = viz;
    this.keys = new Set();
    this.fresh = new Set(); // direction keys pressed in this flight and still held
    this.tapped = new Set(); // and those pressed since the last trick, held or not
    this.trickAt = 0;
    this.oct = -1; // the stick direction that already gave its trick
    this.sweep = 0; // angle the stick has turned one way, radians
    this.sweepA = null;
    this.sweepT = 0;
    this.aimA = null; // where the thumb came to rest, and since when
    this.aimT = 0;
    this.taps = []; // last arrow taps in the air: [quadrant, time]
    this.air = false;
    this.ptr = new Map();
    this.stickId = null;
    this.extraHold = 0;
    this.touch = null;
    this.usesKeys = !matchMedia('(pointer: coarse)').matches; // picks the wording of hints
    this.rampNear = () => false; // set by the game: is a kicker close ahead
    this.aimNear = () => false; // and is a range open, where a touch throws a snowball

    const radius = () => Math.max(46, Math.min(innerWidth, innerHeight) * 0.11);

    el.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      if (e.pointerType === 'touch') this.usesKeys = false;
      el.setPointerCapture?.(e.pointerId);
      const p = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, t: performance.now(), jumped: false };
      this.ptr.set(e.pointerId, p);
      if (this.stickId === null) {
        this.stickId = e.pointerId;
        this.showViz(p);
        // On a kicker a tap counts the moment the finger lands: waiting for
        // the lift cost a tenth of a second and the best launch with it.
        if (this.aimNear()) {
          p.jumped = true;
          this.events.push({ type: 'shoot', sx: e.clientX, sy: e.clientY });
        } else if (this.rampNear()) {
          p.jumped = true;
          this.events.push({ type: 'jump' });
        }
      } else {
        this.extraHold++;
        this.events.push({ type: 'jump', sx: e.clientX, sy: e.clientY });
      }
    });
    el.addEventListener('pointermove', (e) => {
      const p = this.ptr.get(e.pointerId);
      if (!p) return;
      p.x = e.clientX;
      p.y = e.clientY;
      if (e.pointerId !== this.stickId) return;
      const R = radius();
      let dx = p.x - p.ox;
      let dy = p.y - p.oy;
      const len = Math.hypot(dx, dy);
      if (len > R) {
        // the origin trails the finger so a reversal responds at once
        p.ox += (dx / len) * (len - R);
        p.oy += (dy / len) * (len - R);
        dx = p.x - p.ox;
        dy = p.y - p.oy;
      }
      this.touch = { x: dx / R, y: -dy / R };
      this.showViz(p);
    });
    const up = (e) => {
      const p = this.ptr.get(e.pointerId);
      if (!p) return;
      this.ptr.delete(e.pointerId);
      if (e.pointerId === this.stickId) {
        // a quick touch that went nowhere is a jump
        if (this.enabled && !p.jumped && performance.now() - p.t < 220 && Math.hypot(p.x - p.x0, p.y - p.y0) < 16) this.events.push({ type: 'jump', sx: p.x0, sy: p.y0 });
        this.stickId = null;
        this.touch = null;
        this.viz.style.opacity = 0;
      } else {
        this.extraHold = Math.max(0, this.extraHold - 1);
      }
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'Escape' || e.code === 'KeyP') this.events.push({ type: 'pause' });
      if (!this.enabled) return;
      if (DIR[e.code]) {
        this.usesKeys = true;
        if (this.air) {
          this.fresh.add(e.code);
          this.tapped.add(e.code);
          this.trickAt = performance.now() + SETTLE;
          this.tapCircle(QUAD[DIR[e.code][0] + DIR[e.code][1] * 256]);
        }
      }
      if (e.code === 'Space') this.events.push({ type: 'jump' });
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    });
    addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      this.fresh.delete(e.code);
    });
    addEventListener('blur', () => this.keys.clear());
  }

  showViz(p) {
    const v = this.viz;
    v.style.opacity = 1;
    v.style.left = p.ox + 'px';
    v.style.top = p.oy + 'px';
    v.firstElementChild.style.transform = `translate(${p.x - p.ox}px, ${p.y - p.oy}px)`;
  }

  // four taps that walk round the clock inside a second
  tapCircle(q) {
    const now = performance.now();
    const T = this.taps;
    T.push([q, now]);
    if (T.length > 4) T.shift();
    if (T.length < 4 || now - T[0][1] > 1000) return;
    const step = (T[1][0] - T[0][0] + 4) % 4;
    if (step !== 1 && step !== 3) return;
    for (let i = 2; i < 4; i++) if ((T[i][0] - T[i - 1][0] + 4) % 4 !== step) return;
    this.taps = [];
    this.tapped.clear();
    this.trickAt = 0;
    this.events.push({ type: 'trick', n: step === 1 ? SUPER_CCW : SUPER_CW });
  }

  // The game says when the rider leaves the snow. What was held before that
  // moment is steering, not a trick: only a new press or a new direction counts.
  setAir(air) {
    if (air === this.air) return;
    this.air = air;
    this.fresh.clear();
    this.tapped.clear();
    this.trickAt = 0;
    this.taps = [];
    this.sweep = 0;
    this.sweepA = null;
    const s = this.touch;
    this.oct = air && s && Math.hypot(s.x, s.y) > 0.5 ? octant(s.x, s.y) : -1;
  }

  // call once per frame
  poll() {
    const k = this.keys;
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    if (this.touch) {
      // a wide dead zone up and down: steering alone must not brake or boost
      x = Math.abs(this.touch.x) < 0.12 ? 0 : this.touch.x;
      y = Math.abs(this.touch.y) < 0.34 ? 0 : this.touch.y;
    }
    this.stick.x = clamp(x, -1, 1);
    this.stick.y = clamp(y, -1, 1);
    this.grab = k.has('Space') || this.extraHold > 0;

    if (this.air) {
      if (this.trickAt && performance.now() >= this.trickAt) {
        this.trickAt = 0;
        let fx = 0;
        let fy = 0;
        // a key still held joins the new press: hold up, tap right, get the diagonal
        for (const c of new Set([...this.fresh, ...this.tapped])) {
          fx += DIR[c][0];
          fy += DIR[c][1];
        }
        this.tapped.clear();
        if (fx || fy) this.events.push({ type: 'trick', n: octant(fx, fy) });
      }
      const s = this.touch;
      const m = s ? Math.hypot(s.x, s.y) : 0;
      if (m < 0.3) this.oct = -1;
      this.circle(s, m);
      if (m > 0.55) {
        // A direction counts once the thumb rests in it. On its way round a
        // circle the thumb never rests, so the sweep gives the circle trick alone.
        const ang = Math.atan2(s.y, s.x);
        const now = performance.now();
        const off = this.aimA === null ? 9 : Math.abs(Math.atan2(Math.sin(ang - this.aimA), Math.cos(ang - this.aimA)));
        if (off > 0.2) {
          this.aimA = ang;
          this.aimT = now;
        }
        // near the border of two directions nothing fires, or a shaky thumb would
        const a = ang / (Math.PI / 4);
        const n = (Math.round(a) + 8) % 8;
        if (now - this.aimT >= REST && n !== this.oct && Math.abs(a - Math.round(a)) < 0.38) {
          this.oct = n;
          this.events.push({ type: 'trick', n });
        }
      } else this.aimA = null;
    }
    const ev = this.events;
    this.events = [];
    return ev;
  }

  // The stick swept all the way round in one direction, without a stop.
  circle(s, m) {
    const now = performance.now();
    if (m < 0.5) {
      this.sweepA = null;
      this.sweep = 0;
      return;
    }
    const a = Math.atan2(s.y, s.x);
    if (this.sweepA !== null) {
      let da = a - this.sweepA;
      if (da > Math.PI) da -= 2 * Math.PI;
      if (da < -Math.PI) da += 2 * Math.PI;
      // a turn the other way, or a pause, starts the count again
      if ((da * this.sweep < 0 && Math.abs(da) > 0.15) || now - this.sweepT > 1300) {
        this.sweep = 0;
        this.sweepT = now;
      }
      if (!this.sweep) this.sweepT = now;
      this.sweep += da;
      if (Math.abs(this.sweep) >= CIRCLE) {
        this.events.push({ type: 'trick', n: this.sweep > 0 ? SUPER_CCW : SUPER_CW });
        this.sweep = 0;
        this.oct = octant(s.x, s.y);
      }
    }
    this.sweepA = a;
  }

  reset() {
    this.events.length = 0;
    this.ptr.clear();
    this.fresh.clear();
    this.tapped.clear();
    this.trickAt = 0;
    this.taps = [];
    this.sweep = 0;
    this.sweepA = null;
    this.stickId = null;
    this.touch = null;
    this.extraHold = 0;
    this.viz.style.opacity = 0;
  }
}
