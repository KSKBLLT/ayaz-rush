import { box, cyl, cone, ball, torus, put, merge } from './geo.js';

// What the two riders are made of. Each look returns the geometry of every
// part in body space: front is +Z, the lead foot is +X. Limbs are one unit
// long and get stretched between their joints, so what sits on them (a cuff,
// a band) is given in shares of the bone. tip: the part that streams behind
// in the wind (the end of a hat, a braid), tipAt where it hangs from the
// head, tipK which way it bends.
const N = 12; // sides of every round part
const SKIN = 0xe8b48a;
const NAVY = 0x171a46;
const FUR = 0xfdfdff;
const FUR_D = 0xd5def5;
const both = (f) => [f(1), f(-1)];
const seg = (r0, r1, a, b = a) => cyl(r0, r1, 1, N, a, b);

// Ayaz Ata: a red coat with white fur and gold ornament, a borik with goggles
// pushed up on its brim, a beard down to the chest and a gift sack on the back.
function ayaz() {
  const RED = 0xe23b2e;
  const RED_D = 0xb1302a;
  const GOLD = 0xffc531;
  const skirt = [
    put(cyl(0.29, 0.37, 0.3, N, RED_D, RED), 0, -0.11, 0),
    put(cyl(0.385, 0.39, 0.08, N, FUR_D, FUR), 0, -0.27, 0),
    put(cyl(0.356, 0.364, 0.03, N, GOLD), 0, -0.2, 0),
    put(box(0.08, 0.3, 0.03, FUR), 0, -0.11, 0.335, -0.26),
  ];
  for (let k = 0; k < 10; k++) {
    const a = ((k + 0.5) / 10) * Math.PI * 2;
    skirt.push(put(put(box(0.05, 0.05, 0.02, GOLD), 0, 0, 0, 0, 0, Math.PI / 4), Math.sin(a) * 0.342, -0.135, Math.cos(a) * 0.342, 0, a));
  }
  return {
    thigh: seg(0.125, 0.145, RED_D, RED),
    shin: seg(0.142, 0.122, RED, RED_D),
    knee: ball(0.142, RED_D, RED),
    upper: seg(0.1, 0.118, RED),
    fore: merge([seg(0.118, 0.105, RED, RED_D), put(cyl(0.135, 0.135, 0.26, N, FUR_D, FUR), 0, 0.37, 0), put(cyl(0.123, 0.12, 0.07, N, GOLD), 0, 0.17, 0)]),
    elbow: ball(0.116, RED_D, RED),
    hand: merge([put(ball(0.118, NAVY, 0x2a2f7a), 0, 0, 0, 0, 0, 0, 1, 1.1, 0.85), put(ball(0.052, NAVY, 0x2a2f7a), 0, 0.03, 0.1)]),
    // felt boots with a fur top, strapped to the board
    boot: merge([
      put(cyl(0.125, 0.135, 0.24, N, 0x1c1c22, 0x33384f), 0, 0.03, -0.03),
      put(ball(0.15, 0x1c1c22, 0x33384f), 0, -0.06, 0.05, 0, 0, 0, 0.92, 0.62, 1.45),
      put(cyl(0.15, 0.15, 0.08, N, FUR_D, FUR), 0, 0.15, -0.03),
      put(box(0.3, 0.06, 0.1, NAVY), 0, -0.02, 0.07),
    ]),
    // the skirt of the coat: fur hem, a gold band with diamonds above it
    pelvis: merge(skirt),
    torso: merge([
      // a round belly under the coat, fur down the front, a sash with a buckle
      put(ball(1, RED_D, RED, 14, 10), 0, 0.3, 0, 0, 0, 0, 0.33, 0.38, 0.31),
      put(ball(1, FUR_D, FUR, 8, 10), 0, 0.3, 0.014, 0, 0, 0, 0.065, 0.385, 0.312),
      put(cyl(0.308, 0.302, 0.085, N, NAVY, 0x2a2f7a), 0, 0.13, 0, 0, 0, 0, 1, 1, 0.94),
      put(box(0.13, 0.11, 0.03, GOLD), 0, 0.13, 0.285),
      put(box(0.07, 0.05, 0.035, NAVY), 0, 0.13, 0.29),
      // fur collar, shoulders
      put(put(torus(0.19, 0.085, FUR), 0, 0, 0, Math.PI / 2), 0, 0.61, 0),
      put(ball(0.145, RED_D, RED), 0.3, 0.5, 0),
      put(ball(0.145, RED_D, RED), -0.3, 0.5, 0),
      // gift sack on a strap across the chest
      put(ball(0.3, 0xb98a4e, 0xd9b178, 10, 7), 0, 0.3, -0.42, 0, 0, 0, 1, 1.15, 0.85),
      put(cone(0.11, 0.17, 7, 0xd9b178), 0, 0.7, -0.42),
      put(cyl(0.09, 0.09, 0.045, 7, GOLD), 0, 0.62, -0.42),
      put(box(0.13, 0.13, 0.02, RED), 0.08, 0.26, -0.672, 0, 0.2, 0.3),
      put(put(torus(0.345, 0.026, 0x8a6a3c), 0, 0, 0, Math.PI / 2), 0, 0.32, 0, 0, 0, 0.9, 1, 1, 0.93),
    ]),
    head: merge([
      ball(0.23, SKIN, 0xf2c8a0, 12, 9),
      put(ball(0.055, 0xdf8f73), 0, -0.02, 0.228),
      ...both((s) => put(ball(0.06, 0xee9f88), s * 0.12, -0.035, 0.172)),
      // dark eyes under bushy brows
      ...both((s) => put(ball(0.03, 0x1c1c22), s * 0.085, 0.045, 0.208)),
      ...both((s) => put(ball(0.05, FUR), s * 0.092, 0.105, 0.2, 0, 0, s * 0.28, 1.5, 0.55, 0.7)),
      // the beard lies on the chest; whiskers up to the hat, a moustache, hair behind
      put(ball(1, FUR_D, FUR, 10, 8), 0, -0.2, 0.13, 0.2, 0, 0, 0.21, 0.25, 0.14),
      put(cone(0.15, 0.3, 8, FUR, FUR_D), 0, -0.37, 0.15, Math.PI),
      ...both((s) => put(ball(0.1, FUR_D, FUR), s * 0.175, -0.06, 0.08, 0, 0, 0, 0.7, 1.4, 1)),
      ...both((s) => put(ball(0.07, FUR), s * 0.072, -0.088, 0.205, 0, 0, s * -0.5, 1.5, 0.7, 0.8)),
      put(ball(0.215, FUR_D, FUR), 0, -0.04, -0.06, 0, 0, 0, 1.05, 0.9, 1),
      // borik: a fur brim, a red crown with a gold band
      put(cyl(0.262, 0.262, 0.13, N, FUR_D, FUR), 0, 0.17, 0),
      put(cyl(0.165, 0.238, 0.2, N, RED_D, RED), 0, 0.33, 0),
      put(cyl(0.243, 0.24, 0.035, N, GOLD), 0, 0.255, 0),
      // goggles pushed up on the brim
      put(cyl(0.268, 0.268, 0.05, N, NAVY), 0, 0.18, 0),
      ...both((s) => put(box(0.15, 0.115, 0.05, 0x1c1c22), s * 0.078, 0.18, 0.245, 0, s * 0.3)),
    ]),
    glow: merge(both((s) => put(box(0.12, 0.08, 0.05, 0xff7a1a, 0xffe08a), s * 0.08, 0.18, 0.258, 0, s * 0.3))),
    tip: merge([put(cyl(0.06, 0.165, 0.3, N, RED), 0, 0.14, 0), put(ball(0.1, FUR_D, FUR), 0, 0.33, 0)]),
    tipAt: [0, 0.42, 0],
    tipK: 1,
  };
}

// Akshakar, the Snow Maiden: a long azure coat with white fur and silver
// snowflakes, white felt boots, a kokoshnik with a snowflake that glows, and
// a fair braid to the waist with a ribbon at the end.
function snow() {
  const BLUE = 0x2f8fe0;
  const BLUE_D = 0x1f62b4;
  const SILVER = 0xcfeeff;
  const HAIR = 0xf3cf6a;
  const HAIR_D = 0xc99436;
  const felt = 0xe4ebf8;
  const flake = (s, c, c2) => merge([0, 1, 2].map((k) => put(box(s, s * 0.22, 0.02, c, c2), 0, 0, 0, 0, 0, (k * Math.PI) / 3)));
  // the coat falls to the knees and flares; fur hem, a silver band, snowflakes
  const skirt = [
    put(cyl(0.25, 0.42, 0.46, N, BLUE_D, BLUE), 0, -0.2, 0),
    put(cyl(0.435, 0.44, 0.08, N, FUR_D, FUR), 0, -0.43, 0),
    put(cyl(0.403, 0.408, 0.03, N, SILVER), 0, -0.345, 0),
    put(box(0.08, 0.46, 0.03, FUR), 0, -0.2, 0.345, -0.35),
  ];
  for (let k = 0; k < 9; k++) {
    const a = ((k + 0.5) / 9) * Math.PI * 2;
    skirt.push(put(flake(0.075, SILVER), Math.sin(a) * 0.36, -0.25, Math.cos(a) * 0.36, -0.35, a));
  }
  const braid = [];
  for (let k = 0; k < 7; k++) braid.push(put(ball(0.075 - k * 0.006, HAIR_D, HAIR, 8, 6), 0, -0.05 - k * 0.1, 0, 0, k * 0.7, 0, 1, 1.3, 1));
  braid.push(...both((s) => put(ball(0.05, BLUE_D, BLUE), s * 0.055, -0.72, 0, 0, 0, s * 0.6, 1.4, 0.7, 0.6)), put(ball(0.03, BLUE), 0, -0.72, 0));
  // the kokoshnik: a half disc standing over the brow, pearls round its rim
  const kokoshnik = [put(cyl(0.25, 0.25, 0.05, 16, BLUE_D, BLUE), 0, 0.13, 0.05, Math.PI / 2), put(cyl(0.262, 0.262, 0.03, 16, SILVER), 0, 0.13, 0.045, Math.PI / 2)];
  for (let k = 1; k < 9; k++) {
    const a = (k / 9) * Math.PI;
    kokoshnik.push(put(ball(0.028, FUR, FUR_D, 6, 4), Math.cos(a) * 0.255, 0.13 + Math.sin(a) * 0.255, 0.08));
  }
  return {
    thigh: seg(0.11, 0.13, BLUE_D, BLUE),
    shin: seg(0.125, 0.105, BLUE, BLUE_D),
    knee: ball(0.125, BLUE_D, BLUE),
    upper: seg(0.09, 0.105, BLUE),
    fore: merge([seg(0.105, 0.095, BLUE, BLUE_D), put(cyl(0.125, 0.125, 0.24, N, FUR_D, FUR), 0, 0.38, 0), put(cyl(0.11, 0.108, 0.06, N, SILVER), 0, 0.17, 0)]),
    elbow: ball(0.104, BLUE_D, BLUE),
    hand: merge([put(ball(0.105, FUR_D, FUR), 0, 0, 0, 0, 0, 0, 1, 1.1, 0.85), put(ball(0.046, FUR_D, FUR), 0, 0.03, 0.09)]),
    // white valenki with a blue cuff
    boot: merge([
      put(cyl(0.115, 0.125, 0.26, N, felt, FUR), 0, 0.04, -0.03),
      put(ball(0.14, felt, FUR), 0, -0.06, 0.05, 0, 0, 0, 0.92, 0.62, 1.45),
      put(cyl(0.135, 0.135, 0.06, N, BLUE_D, BLUE), 0, 0.17, -0.03),
      put(box(0.3, 0.06, 0.1, NAVY), 0, -0.02, 0.07),
    ]),
    pelvis: merge(skirt),
    torso: merge([
      put(ball(1, BLUE_D, BLUE, 14, 10), 0, 0.3, 0, 0, 0, 0, 0.27, 0.36, 0.24),
      put(ball(1, FUR_D, FUR, 8, 10), 0, 0.3, 0.012, 0, 0, 0, 0.055, 0.365, 0.246),
      ...[0.2, 0.32, 0.44].map((y) => put(ball(0.024, SILVER), 0, y, 0.25)),
      put(cyl(0.252, 0.246, 0.05, N, SILVER), 0, 0.12, 0, 0, 0, 0, 1, 1, 0.9),
      put(put(torus(0.15, 0.07, FUR), 0, 0, 0, Math.PI / 2), 0, 0.6, 0),
      put(ball(0.12, BLUE_D, BLUE), 0.25, 0.5, 0),
      put(ball(0.12, BLUE_D, BLUE), -0.25, 0.5, 0),
      // a small bag of gifts on a strap, at the hip
      put(ball(0.17, 0xb98a4e, 0xd9b178, 10, 7), -0.05, 0.02, -0.3, 0, 0, 0, 1, 1.1, 0.8),
      put(cyl(0.05, 0.05, 0.04, 7, SILVER), -0.05, 0.2, -0.3),
      put(put(torus(0.3, 0.02, 0x8a6a3c), 0, 0, 0, Math.PI / 2), 0, 0.3, 0, 0, 0, -0.8, 1, 1, 0.85),
    ]),
    head: merge([
      ball(0.22, SKIN, 0xf2c8a0, 12, 9),
      put(ball(0.03, 0xdf9f83), 0, -0.01, 0.222),
      ...both((s) => put(ball(0.05, 0xf29a9a), s * 0.11, -0.05, 0.172)),
      ...both((s) => put(ball(0.028, 0x1c1c22), s * 0.078, 0.035, 0.2)),
      ...both((s) => put(box(0.07, 0.014, 0.02, HAIR_D), s * 0.08, 0.085, 0.205, 0, 0, s * -0.15)),
      put(box(0.05, 0.016, 0.02, 0xc8434a), 0, -0.09, 0.205),
      // fair hair over the crown, two locks by the cheeks
      put(ball(0.232, HAIR_D, HAIR, 12, 9), 0, 0.035, -0.03, 0, 0, 0, 1, 0.95, 1),
      ...both((s) => put(ball(0.065, HAIR_D, HAIR), s * 0.185, -0.07, 0.03, 0, 0, 0, 0.6, 1.5, 0.8)),
      ...kokoshnik,
    ]),
    glow: merge([put(flake(0.12, 0x9fe8ff, 0xffffff), 0, 0.26, 0.085)]),
    tip: merge(braid),
    tipAt: [0, -0.02, -0.19],
    tipK: -1,
  };
}

export const LOOKS = { ayaz, snow };
