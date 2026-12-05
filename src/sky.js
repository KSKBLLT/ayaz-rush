import * as THREE from 'three';
import { PALETTES } from './config.js';
import { cone, put, merge, flat } from './geo.js';
import { rng } from './util.js';

const raw = (hex, v = new THREE.Vector3()) => v.set(((hex >> 16) & 255) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
const ca = new THREE.Color();
const cb = new THREE.Color();
const va = new THREE.Vector3();
const vb = new THREE.Vector3();

export class Sky {
  constructor(scene, fx) {
    this.scene = scene;
    scene.fog = new THREE.Fog(0xffffff, 150, 450);

    this.uni = { uTop: { value: new THREE.Vector3() }, uMid: { value: new THREE.Vector3() }, uHor: { value: new THREE.Vector3() } };
    this.dome = new THREE.Mesh(
      new THREE.SphereGeometry(900, 24, 12),
      new THREE.ShaderMaterial({
        uniforms: this.uni,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
        fragmentShader: `uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uHor; varying vec3 vP;
          void main(){ float h = normalize(vP).y;
            vec3 c = mix(uHor, uMid, smoothstep(-0.05, 0.22, h));
            c = mix(c, uTop, smoothstep(0.16, 0.7, h));
            gl_FragColor = vec4(c, 1.0); }`,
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
      const g = cone(r.range(150, 250), h, 5, 0x4d5196, 0xffffff);
      peaks.push(put(g, Math.sin(a) * dist, h / 2 - 150, Math.cos(a) * dist, 0, r.range(0, 3), 0));
    }
    this.peaks = new THREE.Mesh(flat(merge(peaks)), new THREE.MeshLambertMaterial({ vertexColors: true, fog: false }));
    this.peaks.renderOrder = -9;

    const sp = [];
    for (let i = 0; i < 260; i++) {
      const a = r.range(0, Math.PI * 2);
      const e = r.range(0.12, 1.4);
      sp.push(Math.cos(a) * Math.cos(e) * 860, Math.sin(e) * 860, Math.sin(a) * Math.cos(e) * 860);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 2, sizeAttenuation: false, color: 0xffffff, transparent: true, fog: false, depthWrite: false }));
    this.stars.renderOrder = -9;

    this.sunSprite = fx.glowSprite(0xffffff, 420);
    this.sunSprite.material.fog = false;
    this.sunSprite.renderOrder = -8;

    this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
    this.sun = new THREE.DirectionalLight(0xffffff, 1);
    this.root = new THREE.Group();
    this.root.add(this.dome, this.peaks, this.stars, this.sunSprite);
    scene.add(this.root, this.hemi, this.sun, this.sun.target);
    this.dir = new THREE.Vector3();
    this.blend('dusk', 'dusk', 0);
  }

  // mix two palettes: the delivery run slides from dusk into night
  blend(aName, bName, t) {
    const A = PALETTES[aName];
    const B = PALETTES[bName];
    const mixRaw = (k, out) => out.copy(raw(A[k], va)).lerp(raw(B[k], vb), t);
    const mixCol = (k, out) => out.copy(ca.set(A[k])).lerp(cb.set(B[k]), t);
    mixRaw('top', this.uni.uTop.value);
    mixRaw('mid', this.uni.uMid.value);
    mixRaw('horizon', this.uni.uHor.value);
    mixCol('fog', this.scene.fog.color);
    mixCol('hemiSky', this.hemi.color);
    mixCol('hemiGround', this.hemi.groundColor);
    mixCol('sun', this.sun.color);
    this.sunSprite.material.color.copy(this.sun.color);
    this.hemi.intensity = A.hemiI + (B.hemiI - A.hemiI) * t;
    this.sun.intensity = A.sunI + (B.sunI - A.sunI) * t;
    this.dir.set(...A.sunDir).lerp(va.set(...B.sunDir), t).normalize();
    this.stars.material.opacity = A.stars + (B.stars - A.stars) * t;
    this.sunSprite.position.copy(this.dir).multiplyScalar(820);
  }

  update(camera) {
    this.root.position.copy(camera.position);
    this.sun.position.copy(camera.position).addScaledVector(this.dir, 100);
    this.sun.target.position.copy(camera.position);
  }
}
