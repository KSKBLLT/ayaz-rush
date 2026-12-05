import * as THREE from 'three';
import { PALETTES } from './config.js';
import { cone, put, merge, flat } from './geo.js';
import { toon, noInk, LOOK } from './post.js';
import { rng } from './util.js';

const raw = (hex, v = new THREE.Vector3()) => v.set(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
const ca = new THREE.Color();
const cb = new THREE.Color();
const va = new THREE.Vector3();
const vb = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

const SHADOW_R = 48; // half-side of the square the sun shadow covers, metres
const SHADOW_MAP = 1024;

export class Sky {
  constructor(scene) {
    this.scene = scene;
    scene.fog = new THREE.Fog(0xffffff, 150, 450);

    // The dome is painted in flat bands with a dithered seam, and the sun is
    // a hard disc: no soft gradients anywhere.
    this.uni = {
      uTop: { value: new THREE.Vector3() }, uMid: { value: new THREE.Vector3() }, uHor: { value: new THREE.Vector3() },
      uSun: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3() },
    };
    this.dome = new THREE.Mesh(
      new THREE.SphereGeometry(900, 24, 12),
      new THREE.ShaderMaterial({
        uniforms: this.uni,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: `uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uSun; uniform vec3 uSunDir; varying vec3 vP;
          float bayer2(vec2 a){ a = floor(a); return fract(a.x / 2.0 + a.y * a.y * 0.75); }
          float bayer4(vec2 a){ return bayer2(0.5 * a) * 0.25 + bayer2(a); }
          void main(){ vec3 n = normalize(vP);
            float h = clamp(n.y * 1.25 + 0.06, 0.0, 0.999);
            float b = floor(h * 7.0 + bayer4(gl_FragCoord.xy) * 0.9) / 7.0;
            vec3 c = b < 0.34 ? mix(uHor, uMid, b / 0.34) : mix(uMid, uTop, (b - 0.34) / 0.66);
            float s = dot(n, uSunDir);
            c = mix(c, uSun, step(0.9975, s) + 0.35 * step(0.994, s) * (1.0 - step(0.9975, s)));
            gl_FragColor = vec4(c, 0.0); }`,
      })
    );
    this.dome.renderOrder = -10;

    // far peaks of Ile Alatau: a ring that travels with the camera
    const r = rng(2027);
    const peaks = [];
    for (let k = 0; k < 46; k++) {
      const a = (k / 46) * Math.PI * 2 + r.range(-0.05, 0.05);
      const dist = r.range(560, 780);
      const h = r.range(150, 330) * (Math.cos(a) < -0.2 ? 1.25 : 0.9);
      const g = cone(r.range(150, 250), h, 5, 0x3f5f95, 0xffffff);
      peaks.push(put(g, Math.sin(a) * dist, h / 2 - 150, Math.cos(a) * dist, 0, r.range(0, 3), 0));
    }
    this.peaks = new THREE.Mesh(flat(merge(peaks)), noInk(toon({ vertexColors: true, fog: false })));
    this.peaks.renderOrder = -9;

    const sp = [];
    for (let i = 0; i < 260; i++) {
      const a = r.range(0, Math.PI * 2);
      const e = r.range(0.12, 1.4);
      sp.push(Math.cos(a) * Math.cos(e) * 860, Math.sin(e) * 860, Math.sin(a) * Math.cos(e) * 860);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 1, sizeAttenuation: false, color: 0xffffff, transparent: true, fog: false, depthWrite: false }));
    this.stars.renderOrder = -9;

    this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
    this.sun = new THREE.DirectionalLight(0xffffff, 1);
    this.sun.castShadow = true;
    const sh = this.sun.shadow;
    sh.mapSize.set(SHADOW_MAP, SHADOW_MAP);
    sh.camera.left = sh.camera.bottom = -SHADOW_R;
    sh.camera.right = sh.camera.top = SHADOW_R;
    sh.camera.near = 1;
    sh.camera.far = 300;
    sh.bias = -0.001;
    sh.normalBias = 0.06;
    this.root = new THREE.Group();
    this.root.add(this.dome, this.peaks, this.stars);
    scene.add(this.root, this.hemi, this.sun, this.sun.target);
    this.dir = new THREE.Vector3();
    this.blend('dusk', 'dusk', 0);
  }

  // mix two palettes: the delivery run slides from golden hour into night
  blend(aName, bName, t) {
    const A = PALETTES[aName];
    const B = PALETTES[bName];
    const mixRaw = (k, out) => out.copy(raw(A[k], va)).lerp(raw(B[k], vb), t);
    const mixCol = (k, out) => out.copy(ca.set(A[k])).lerp(cb.set(B[k]), t);
    mixRaw('top', this.uni.uTop.value);
    mixRaw('mid', this.uni.uMid.value);
    mixRaw('horizon', this.uni.uHor.value);
    mixRaw('disc', this.uni.uSun.value);
    mixCol('fog', this.scene.fog.color);
    mixCol('hemiSky', this.hemi.color);
    mixCol('hemiGround', this.hemi.groundColor);
    mixCol('sun', this.sun.color);
    this.hemi.intensity = A.hemiI + (B.hemiI - A.hemiI) * t;
    this.sun.intensity = A.sunI + (B.sunI - A.sunI) * t;
    this.dir.set(...A.sunDir).lerp(va.set(...B.sunDir), t).normalize();
    this.uni.uSunDir.value.copy(this.dir);
    this.stars.material.opacity = A.stars + (B.stars - A.stars) * t;
    mixCol('rim', LOOK.uRim.value);
    LOOK.uPoolI.value = A.pool + (B.pool - A.pool) * t;
  }

  // focus is the point the shadows are centred on (a little ahead of the rider)
  update(camera, focus) {
    this.root.position.copy(camera.position);
    // Move the light in whole shadow texels, or hard shadow edges crawl.
    const texel = (2 * SHADOW_R) / SHADOW_MAP;
    const right = va.crossVectors(UP, this.dir).normalize();
    const up = vb.crossVectors(this.dir, right);
    const a = Math.round(focus.dot(right) / texel) * texel;
    const b = Math.round(focus.dot(up) / texel) * texel;
    const c = focus.dot(this.dir);
    const t = this.sun.target.position;
    t.set(0, 0, 0).addScaledVector(right, a).addScaledVector(up, b).addScaledVector(this.dir, c);
    this.sun.position.copy(t).addScaledVector(this.dir, 140);
  }
}
