import { clamp } from './util.js';

// One finger is a floating joystick: sideways steers, up speeds up, down
// brakes. A short flick is a trick or a hop, a tap throws a gift.
// Keyboard: WASD or arrows steer, Space jumps and grabs, F / E / Enter throw.
export class Input {
  constructor(el, viz) {
    this.stick = { x: 0, y: 0 };
    this.events = [];
    this.grab = false;
    this.enabled = false;
    this.viz = viz;
    this.keys = new Set();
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
      const dt = performance.now() - p.t;
      const dx = p.x - p.x0;
      const dy = p.y - p.y0;
      const dist = Math.hypot(dx, dy);
      if (this.enabled && dt < 260) {
        if (dist < 16) this.events.push({ type: 'throw', side: p.x < innerWidth / 2 ? -1 : 1 });
        else if (dist > 34 && dist / dt > 0.3) {
          const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
          this.events.push({ type: 'flick', dir, touch: true });
        }
      }
      if (e.pointerId === this.stickId) {
        this.stickId = null;
        this.touch = null;
        this.viz.style.opacity = 0;
      } else {
        this.extraHold = Math.max(0, this.extraHold - 1);
      }
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    const DIR = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down' };
    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.keys.add(e.code);
      if (e.code === 'Escape' || e.code === 'KeyP') this.events.push({ type: 'pause' });
      if (e.code === 'KeyM') this.events.push({ type: 'music' });
      if (!this.enabled) return;
      if (DIR[e.code]) this.usesKeys = true;
      if (DIR[e.code]) this.events.push({ type: 'flick', dir: DIR[e.code], touch: false });
      if (e.code === 'Space') this.events.push({ type: 'jump' });
      if (e.code === 'KeyF' || e.code === 'KeyE' || e.code === 'Enter') this.events.push({ type: 'throw', side: 0 });
      if (e.code === 'KeyQ') this.events.push({ type: 'throw', side: -1 });
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.keys.clear());
  }

  showViz(p) {
    const v = this.viz;
    v.style.opacity = 1;
    v.style.left = p.ox + 'px';
    v.style.top = p.oy + 'px';
    v.firstElementChild.style.transform = `translate(${p.x - p.ox}px, ${p.y - p.oy}px)`;
  }

  // call once per frame
  poll() {
    const k = this.keys;
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    if (this.touch) {
      const dead = (v) => (Math.abs(v) < 0.12 ? 0 : v);
      x = dead(this.touch.x);
      y = dead(this.touch.y);
    }
    this.stick.x = clamp(x, -1, 1);
    this.stick.y = clamp(y, -1, 1);
    this.grab = k.has('Space') || this.extraHold > 0;
    const ev = this.events;
    this.events = [];
    return ev;
  }

  reset() {
    this.events.length = 0;
    this.ptr.clear();
    this.stickId = null;
    this.touch = null;
    this.extraHold = 0;
    this.viz.style.opacity = 0;
  }
}
