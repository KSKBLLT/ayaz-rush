import { clamp } from './util.js';

// One finger is a floating joystick: sideways steers, up speeds up, down
// brakes. A second finger (or a quick tap) jumps, and held in the air it grabs.
// In the air the stick picks tricks: every new direction is a new trick.
// Keyboard: WASD or arrows for the stick, Space to jump and to grab.
const DIR = { KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0], KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1] };
const SETTLE = 60; // ms to wait for a second key, so two keys make a diagonal
const octant = (x, y) => (Math.round(Math.atan2(y, x) / (Math.PI / 4)) + 8) % 8;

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
    this.air = false;
    this.ptr = new Map();
    this.stickId = null;
    this.extraHold = 0;
    this.touch = null;
    this.usesKeys = !matchMedia('(pointer: coarse)').matches; // picks the wording of hints

    const radius = () => Math.max(46, Math.min(innerWidth, innerHeight) * 0.11);

    el.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      if (e.pointerType === 'touch') this.usesKeys = false;
      el.setPointerCapture?.(e.pointerId);
      const p = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, t: performance.now() };
      this.ptr.set(e.pointerId, p);
      if (this.stickId === null) {
        this.stickId = e.pointerId;
        this.showViz(p);
      } else {
        this.extraHold++;
        this.events.push({ type: 'jump' });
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
        if (this.enabled && performance.now() - p.t < 220 && Math.hypot(p.x - p.x0, p.y - p.y0) < 16) this.events.push({ type: 'jump' });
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

  // The game says when the rider leaves the snow. What was held before that
  // moment is steering, not a trick: only a new press or a new direction counts.
  setAir(air) {
    if (air === this.air) return;
    this.air = air;
    this.fresh.clear();
    this.tapped.clear();
    this.trickAt = 0;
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
      else if (m > 0.55) {
        // near the border of two directions nothing fires, or a shaky thumb would
        const a = Math.atan2(s.y, s.x) / (Math.PI / 4);
        const n = (Math.round(a) + 8) % 8;
        if (n !== this.oct && Math.abs(a - Math.round(a)) < 0.38) {
          this.oct = n;
          this.events.push({ type: 'trick', n });
        }
      }
    }
    const ev = this.events;
    this.events = [];
    return ev;
  }

  reset() {
    this.events.length = 0;
    this.ptr.clear();
    this.fresh.clear();
    this.tapped.clear();
    this.trickAt = 0;
    this.stickId = null;
    this.touch = null;
    this.extraHold = 0;
    this.viz.style.opacity = 0;
  }
}
