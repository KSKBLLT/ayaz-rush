import * as THREE from 'three';
import { box, cyl, cone, ball, put, merge } from './geo.js';
import { damp, lerp } from './util.js';

// Ayaz Ata as a Y2K snowboarder: red and white suit, santa hat, mirror
// goggles, beard out from under them, gift sack on the back.
// Body space: front is +Z, the lead foot is +X. The body stands sideways on
// the board, so body +X is the direction of travel.
const RED = 0xe23b2e;
const RED_D = 0xb1302a;
const FUR = 0xfdfdff;
const SKIN = 0xe8b48a;
const NAVY = 0x171a46;
const GOLD = 0xffc531;
const Y = new THREE.Vector3(0, 1, 0);
const a3 = new THREE.Vector3();
const b3 = new THREE.Vector3();
const c3 = new THREE.Vector3();
const dn = new THREE.Vector3();
const ax = new THREE.Vector3();

function aim(mesh, p0, p1) {
  dn.subVectors(p1, p0);
  const len = dn.length();
  mesh.position.addVectors(p0, p1).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(Y, dn.divideScalar(len || 1));
  mesh.scale.set(1, len, 1);
}

// two-bone IK: bends the joint toward the pole direction
function limb(upper, lower, root, target, pole, l1, l2, joint) {
  dn.subVectors(target, root);
  const c = Math.min(dn.length(), l1 + l2 - 0.002);
  dn.normalize();
  const a = (l1 * l1 - l2 * l2 + c * c) / (2 * c);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  c3.copy(pole).addScaledVector(dn, -pole.dot(dn)).normalize();
  joint.copy(root).addScaledVector(dn, a).addScaledVector(c3, h);
  b3.copy(root).addScaledVector(dn, c);
  aim(upper, root, joint);
  aim(lower, joint, b3);
  return b3;
}

export class Rider {
  constructor(matLit, matGlow) {
    this.mat = matLit;
    this.root = new THREE.Group();
    this.tilt = new THREE.Group();
    this.pivot = new THREE.Group();
    this.inner = new THREE.Group();
    this.pivot.position.y = 0.85;
    this.inner.position.y = -0.85;
    this.root.add(this.tilt);
    this.tilt.add(this.pivot);
    this.pivot.add(this.inner);

    this.board = new THREE.Mesh(new THREE.BufferGeometry(), matLit);
    this.inner.add(this.board);

    this.body = new THREE.Group();
    this.body.rotation.y = Math.PI / 2;
    this.body.position.y = 0.06;
    this.inner.add(this.body);

    const m = (g, mat = matLit) => {
      const mesh = new THREE.Mesh(g, mat);
      this.body.add(mesh);
      return mesh;
    };
    const seg = (r0, r1, a, b = a) => cyl(r0, r1, 1, 7, a, b);
    this.thigh = [m(seg(0.115, 0.135, RED_D, RED)), m(seg(0.115, 0.135, RED_D, RED))];
    this.shin = [m(seg(0.135, 0.11, RED, RED_D)), m(seg(0.135, 0.11, RED, RED_D))];
    this.upper = [m(seg(0.085, 0.105, RED)), m(seg(0.085, 0.105, RED))];
    this.fore = [m(seg(0.1, 0.085, FUR, RED)), m(seg(0.1, 0.085, FUR, RED))];
    this.hand = [m(ball(0.105, NAVY, 0x2a2f7a)), m(ball(0.105, NAVY, 0x2a2f7a))];
    const boot = () => merge([box(0.2, 0.2, 0.34, 0x1c1c22, 0x2a2f55), put(box(0.24, 0.07, 0.2, FUR), 0, 0.13, -0.02), put(box(0.26, 0.08, 0.3, NAVY), 0, -0.1, 0)]);
    this.boot = [m(boot()), m(boot())];
    this.boot[0].position.set(0.27, 0.12, 0.02);
    this.boot[1].position.set(-0.27, 0.12, 0.02);
    this.pelvis = m(cyl(0.25, 0.22, 0.24, 8, RED_D, RED));

    this.torso = new THREE.Group();
    this.body.add(this.torso);
    const torso = merge([
      put(cyl(0.27, 0.26, 0.52, 9, RED_D, RED), 0, 0.3, 0),
      put(cyl(0.29, 0.29, 0.11, 9, FUR), 0, 0.04, 0),
      put(cyl(0.275, 0.275, 0.035, 9, GOLD), 0, 0.12, 0),
      put(cyl(0.272, 0.272, 0.07, 9, 0x1c1c22), 0, 0.2, 0),
      put(box(0.12, 0.1, 0.03, GOLD), 0, 0.2, 0.265),
      put(box(0.07, 0.3, 0.03, FUR), 0, 0.42, 0.262),
      put(cyl(0.2, 0.24, 0.11, 9, FUR), 0, 0.59, 0),
      put(ball(0.13, RED), 0.31, 0.5, 0),
      put(ball(0.13, RED), -0.31, 0.5, 0),
      // gift sack
      put(ball(0.27, 0xb98a4e, 0xd9b178), 0, 0.3, -0.36, 0, 0, 0, 1, 1.15, 0.85),
      put(cone(0.1, 0.16, 6, 0xd9b178), 0, 0.66, -0.36),
      put(cyl(0.085, 0.085, 0.04, 6, RED), 0, 0.58, -0.36),
      put(box(0.5, 0.05, 0.05, 0x8a6a3c), 0, 0.5, -0.14, 0, 0, 0.5),
    ]);
    this.torso.add(new THREE.Mesh(torso, matLit));

    this.head = new THREE.Group();
    this.head.position.y = 0.8;
    this.torso.add(this.head);
    const head = merge([
      ball(0.2, SKIN, 0xf2c8a0),
      put(ball(0.045, 0xd99a78), 0, -0.03, 0.2),
      // beard: one big wedge and two cheeks
      put(cone(0.19, 0.4, 8, FUR, 0xe6ecff), 0, -0.24, 0.07, Math.PI),
      put(ball(0.11, FUR), 0.11, -0.1, 0.1),
      put(ball(0.11, FUR), -0.11, -0.1, 0.1),
      put(ball(0.06, FUR), 0.06, -0.075, 0.185),
      put(ball(0.06, FUR), -0.06, -0.075, 0.185),
      // goggle strap and frame
      put(cyl(0.207, 0.207, 0.075, 10, NAVY), 0, 0.05, 0),
      put(box(0.34, 0.15, 0.08, 0x1c1c22), 0, 0.05, 0.16),
      // hat
      put(cyl(0.225, 0.225, 0.1, 10, FUR), 0, 0.14, 0),
      put(cyl(0.13, 0.205, 0.2, 9, RED_D, RED), 0, 0.28, 0),
    ]);
    this.head.add(new THREE.Mesh(head, matLit));
    this.head.add(new THREE.Mesh(put(box(0.3, 0.11, 0.06, 0xff7a1a, 0xffe08a), 0, 0.05, 0.185), matGlow));
    this.hatTip = new THREE.Group();
    this.hatTip.position.set(0, 0.37, 0);
    this.hatTip.add(new THREE.Mesh(merge([put(cyl(0.05, 0.13, 0.3, 8, RED), 0, 0.14, 0), put(ball(0.085, FUR), 0, 0.33, 0)]), matLit));
    this.head.add(this.hatTip);

    this.root.traverse((o) => o.isMesh && (o.castShadow = true));

    // a ring on the snow straight below: in a flight it shows where the ground is
    this.shadow = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.9, 12), new THREE.MeshBasicMaterial({ color: 0x171a46 }));
    this.shadow.rotation.x = -Math.PI / 2;

    // animated pose values
    this.p = { hip: 0.84, lean: 0.1, twist: 0.5, headY: 0.7, roll: 0, pitch: 0, yaw: 0, lx: 0.6, ly: 1.1, lz: 0.15, rx: -0.6, ry: 1.1, rz: 0.12 };
    this.joint = new THREE.Vector3();
    this.setBoard({ top: RED, stripe: 0xfff3dc, base: NAVY });
  }

  setBoard(b) {
    this.board.geometry.dispose();
    this.board.geometry = merge([
      put(box(0.36, 0.05, 1.12, b.top), 0, 0.025, 0),
      put(box(0.36, 0.05, 0.3, b.top), 0, 0.075, -0.69, 0.36),
      put(box(0.36, 0.05, 0.3, b.top), 0, 0.075, 0.69, -0.36),
      put(box(0.12, 0.012, 1.0, b.stripe), 0, 0.056, 0),
      put(box(0.3, 0.012, 0.14, b.stripe), 0, 0.056, -0.42, 0, Math.PI / 4),
      put(box(0.37, 0.02, 1.1, b.base), 0, -0.008, 0),
      put(box(0.4, 0.06, 0.2, 0x1c1c22), 0, 0.07, -0.27),
      put(box(0.4, 0.06, 0.2, 0x1c1c22), 0, 0.07, 0.27),
    ]);
  }

  // s: x,y,z, ground, yaw, slope, lean, crouch, brake, air, axis, angle, tuck, grab,
  //    throwT (0..1 or -1), throwSide, crash (0..1), victory, idle, speedN, hidden
  update(dt, s) {
    const p = this.p;
    const t = performance.now() / 1000;
    const k = (cur, to, rate = 12) => damp(cur, to, rate, dt);

    this.root.position.set(s.x, s.y, s.z);
    this.root.visible = !s.hidden;
    p.yaw = k(p.yaw, s.yaw + s.brake * 1.1, 10);
    p.pitch = k(p.pitch, s.slope, 10);
    p.roll = k(p.roll, -s.lean * 0.5, 9);
    this.root.rotation.y = p.yaw;
    this.tilt.rotation.x = p.pitch;
    this.tilt.rotation.z = p.roll;
    if (s.crash > 0) this.pivot.rotation.set(s.crash * 9, s.crash * 5, 0, 'YXZ');
    else this.pivot.quaternion.setFromAxisAngle(ax.set(...s.axis), s.angle);

    // pose targets
    let hip = lerp(0.84, 0.56, s.crouch);
    let lean = 0.12 + s.crouch * 0.45;
    let twist = 0.5;
    let L = [0.62, hip + 0.3, 0.18];
    let R = [-0.6, hip + 0.34, 0.14];
    const wob = Math.sin(t * 7) * 0.03 * s.speedN;
    L[1] += wob + s.lean * 0.18;
    R[1] -= wob + s.lean * 0.18;
    if (s.crouch > 0.6) {
      L = [0.3, hip + 0.1, -0.3];
      R = [-0.3, hip + 0.1, -0.32];
    }
    if (s.brake > 0.3) {
      lean = -0.15;
      L = [0.7, hip + 0.5, 0.25];
      R = [-0.7, hip + 0.45, 0.2];
    }
    if (s.air) {
      hip = 0.62;
      lean = 0.3;
      L = [0.72, hip + 0.8, 0.1];
      R = [-0.72, hip + 0.72, 0.1];
    }
    if (s.tuck) {
      hip = 0.5;
      lean = 0.55;
      L = [0.4, hip + 0.35, 0.3];
      R = [-0.4, hip + 0.35, 0.3];
    }
    if (s.grab) {
      hip = 0.46;
      lean = 0.75;
      L = [0.45, hip + 1.0, 0.0];
      R = [-0.3, 0.14, 0.34];
    }
    if (s.throwT >= 0) {
      const sw = Math.sin(Math.min(1, s.throwT * 1.6) * Math.PI);
      R = [lerp(-0.1, -0.2, sw), hip + lerp(0.5, 0.9, sw), lerp(-0.3, s.throwSide * 0.8, sw)];
      twist = 0.5 + s.throwSide * 0.5 * sw;
    }
    if (s.crash > 0) {
      L = [0.7, hip + 0.7 + Math.sin(t * 30) * 0.2, 0.2];
      R = [-0.7, hip + 0.7 + Math.cos(t * 30) * 0.2, 0.2];
    }
    if (s.victory) {
      hip = 0.8 + Math.abs(Math.sin(t * 5)) * 0.05;
      lean = -0.05;
      twist = 0.2;
      L = [0.42, hip + 1.05 + Math.sin(t * 10) * 0.08, 0.1];
      R = [-0.42, hip + 1.05 + Math.cos(t * 10) * 0.08, 0.1];
    }
    if (s.idle) {
      hip = 0.84 + Math.sin(t * 1.6) * 0.012;
      lean = 0.06;
      twist = 0.25;
      L = [0.36, hip + 0.02, 0.12];
      R = [-0.34, hip + 0.3 + Math.sin(t * 1.6) * 0.02, 0.26];
    }
    p.hip = k(p.hip, hip);
    p.lean = k(p.lean, lean);
    p.twist = k(p.twist, twist);
    p.lx = k(p.lx, L[0]); p.ly = k(p.ly, L[1]); p.lz = k(p.lz, L[2]);
    p.rx = k(p.rx, R[0], 16); p.ry = k(p.ry, R[1], 16); p.rz = k(p.rz, R[2], 16);

    // legs
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? 1 : -1;
      a3.set(sx * 0.12, p.hip, 0);
      limb(this.thigh[i], this.shin[i], a3.clone(), a3.clone().set(sx * 0.27, 0.2, 0.02), c3.set(sx * 0.35, 0.1, 1).clone(), 0.4, 0.4, this.joint);
    }
    this.pelvis.position.set(0, p.hip + 0.02, 0);
    this.torso.position.set(0, p.hip + 0.08, 0);
    this.torso.rotation.set(p.lean, p.twist, 0);
    this.head.rotation.set(-p.lean * 0.7, s.idle ? 0.3 : 0.75 - p.twist * 0.3, 0);

    // arms: shoulders follow the torso lean
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? 1 : -1;
      const sh = new THREE.Vector3(sx * 0.31, 0.5, 0).applyEuler(this.torso.rotation).add(this.torso.position);
      const tg = i === 0 ? new THREE.Vector3(p.lx, p.ly, p.lz) : new THREE.Vector3(p.rx, p.ry, p.rz);
      const end = limb(this.upper[i], this.fore[i], sh, tg, new THREE.Vector3(sx * 0.2, -1, -0.5), 0.31, 0.31, this.joint);
      this.hand[i].position.copy(end);
    }

    const flutter = Math.sin(t * 13) * 0.12 * s.speedN;
    this.hatTip.rotation.set(-0.5 - s.speedN * 0.7 + flutter - (s.air ? 0.2 : 0), 0, flutter * 0.5);

    const h = s.y - s.ground;
    this.shadow.position.set(s.x, s.ground + 0.08, s.z);
    this.shadow.scale.setScalar(1 + Math.min(0.8, h * 0.08));
    this.shadow.visible = s.air && h > 1.2;
  }

  handWorld(out) {
    return this.hand[1].getWorldPosition(out);
  }
}
