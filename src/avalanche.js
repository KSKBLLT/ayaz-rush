import * as THREE from 'three';
import { AVAL } from './config.js';
import { clamp } from './util.js';
import { centerX, centerSlope, terrainY } from './course.js';
import { ico, put, merge, flat } from './geo.js';
import { toon, tones } from './post.js';

// The reason not to crawl down the piste: a wall of snow that follows the
// rider. It keeps a pace a little under the piste speed, so riding opens the
// gap while braking and falls close it. It never drops further back than
// AVAL.max, so no lead is ever safe for long.
export class Avalanche {
  constructor(scene, fx) {
    this.fx = fx;
    const row = (seed, z) => {
      const parts = [];
      for (let i = 0; i < 11; i++) {
        const r = 3.2 + ((i * 7 + seed * 3) % 5) * 0.7;
        parts.push(put(ico(r, 0xc9dcf7, 0xffffff), (i - 5) * 6.4 + seed * 2.1, r * 0.55, z, i * 1.3, i * 0.7 + seed, 0));
      }
      // lit like the piste, so the wall reads as snow and not as rock
      const m = new THREE.Mesh(flat(merge(parts)), toon({ vertexColors: true, gradientMap: tones(3, 6) }));
      m.castShadow = true;
      return m;
    };
    this.rows = [row(0, 0), row(1, 5), row(2, 10)];
    this.root = new THREE.Group();
    this.root.add(...this.rows);
    this.root.visible = false;
    scene.add(this.root);
    this.reset(0, false);
  }

  reset(d, on) {
    this.on = on;
    this.d = d - AVAL.start;
    this.gap = AVAL.start;
    this.t = 0;
    this.root.visible = false;
  }

  // thrown back up the slope by the bell
  push(m) {
    this.d -= m;
  }

  // 0 far away, 1 on the rider's heels
  get near() {
    return this.on ? clamp(1 - this.gap / AVAL.warn, 0, 1) : 0;
  }

  // speed: its pace in m/s, or 0 while it waits. Returns the gap in metres.
  update(dt, p, speed, camera) {
    if (!this.on) return (this.gap = AVAL.max);
    this.t += dt;
    this.d = speed > 0 ? Math.max(this.d + speed * dt, p.d - AVAL.max) : p.d - AVAL.start;
    this.gap = p.d - this.d;

    const d = this.d;
    const x = centerX(d);
    this.root.visible = this.gap < 140;
    this.root.position.set(x, terrainY(x, d) - 0.5, -d);
    this.root.rotation.y = -Math.atan(centerSlope(d));
    this.rows.forEach((m, i) => {
      m.position.y = Math.abs(Math.sin(this.t * 5 + i * 1.9)) * 1.6;
      m.rotation.x = Math.sin(this.t * 3.1 + i) * 0.22;
    });

    // Powder boils up over the wall. It rides with the wall, not ahead of it,
    // or it would blind the rider long before the snow arrives.
    const n = this.near;
    if (this.gap < 140) {
      for (let k = 0; k < 2; k++) {
        const u = (Math.random() - 0.5) * 60;
        const y = terrainY(x + u, d) + 2 + Math.random() * 5;
        this.fx.soft.emit(x + u, y, -d + 2, (Math.random() - 0.5) * 5, 4 + Math.random() * 6, -speed, 0.8 + Math.random() * 0.5, 2.5, 6, 1, 1, 1, 0.6, 3, 0.3);
      }
    }
    // and snow thrown past the camera when it is close
    if (n > 0.25 && camera) {
      const c = camera.position;
      for (let k = 0; k < Math.ceil(n * 3); k++) {
        this.fx.soft.emit(c.x + (Math.random() - 0.5) * 16, c.y - 2 + Math.random() * 5, c.z + 1, (Math.random() - 0.5) * 3, Math.random() * 2, -p.v - 18 - Math.random() * 14, 0.5, 0.25 + n * 0.5, 0.1, 1, 1, 1, 0.9, 2, 0);
      }
    }
    return this.gap;
  }
}
