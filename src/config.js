// Every number a designer would want to touch lives here.
export const CHUNK = 80;
export const VIEW_AHEAD = 440;

export const PHYS = {
  gravity: 24,
  maxLateral: 15,
  carry: 0.7, // how much the piste curve carries the rider without input
  accelBoost: 0.42, // stick up: +42% of base speed
  brakeCut: 0.5, // stick down: -50%
  ollie: 7.5,
  perfectLaunch: 3.2,
  launchWindow: 0.28, // seconds before the lip that count as a perfect launch
  crashTime: 1.15,
  invulnTime: 1.6,
};

export const TRICK = {
  spinDur: 0.42,
  flipDur: 0.56,
  landGrace: 0.78, // share of the rotation that must be done to land clean
  spin: 250,
  flip: 400,
  grabPerSec: 220,
  airPerSec: 90,
  perfectLaunch: 200,
  comboHold: 2.0, // seconds on the ground before the pot is banked
  maxMult: 10,
};

export const SCORE = {
  perMeter: 1,
  mandarin: 10,
  nearMiss: 80,
  jumpOver: 120,
  throw: { perfect: 300, good: 150, ok: 80 },
  airMail: 2,
  timeBonus: 40, // per second left on the clock
};

export const SWAG = {
  duration: 7,
  speed: 1.15,
  gain: { trick: 0.1, perfect: 0.2, good: 0.12, ok: 0.07, near: 0.05, over: 0.07 },
};

export const ZONES = [
  { id: 'talgar', from: 0, base: 23 },
  { id: 'shym', from: 1300, base: 26 },
  { id: 'medeu', from: 2800, base: 29 },
];

export const MODES = {
  delivery: { len: 4160, time: 180, palette: 'dusk', quota: 0.55, ranks: [15000, 40000, 80000, 150000] },
  free: { len: Infinity, time: 0, palette: 'day', ranks: [10000, 25000, 50000, 100000] },
  trick: { len: Infinity, time: 90, palette: 'night', ranks: [10000, 25000, 50000, 90000] },
};
export const MODE_IDS = ['delivery', 'free', 'trick'];

export const BOARDS = [
  { id: 'classic', price: 0, speed: 1, turn: 1, air: 1, top: 0xe23b2e, stripe: 0xfff3dc, base: 0x171a46 },
  { id: 'shakhter', price: 150, speed: 1.06, turn: 0.95, air: 1, top: 0x1c1c22, stripe: 0xff7a1a, base: 0xff7a1a },
  { id: 'tulpar', price: 400, speed: 1, turn: 1.05, air: 1.12, top: 0xffc531, stripe: 0x171a46, base: 0xfff3dc },
  { id: 'barys', price: 800, speed: 1.08, turn: 1.12, air: 1.06, top: 0xdff4ff, stripe: 0x2aa7c9, base: 0x171a46 },
];

export const PALETTES = {
  dusk: {
    top: 0x2a2f7a, mid: 0xb86a9a, horizon: 0xffb27a, fog: 0xe9a58c,
    sun: 0xffa868, sunI: 2.3, sunDir: [-0.62, 0.3, -0.45],
    hemiSky: 0xaab4ff, hemiGround: 0xc8a8d8, hemiI: 1.35,
    snow: 0xffffff, snowShade: 0xa7b4f0, peak: 0xffc2b0, peakBase: 0x5a5fa8, stars: 0.25,
  },
  night: {
    top: 0x0b0f3a, mid: 0x2b2a78, horizon: 0x7a5aa8, fog: 0x4a4488,
    sun: 0x9db8ff, sunI: 1.5, sunDir: [0.4, 0.6, -0.5],
    hemiSky: 0x6f7dff, hemiGround: 0x6a5a9a, hemiI: 1.5,
    snow: 0xdfe6ff, snowShade: 0x6f78c8, peak: 0xaab4ff, peakBase: 0x2a2c66, stars: 1,
  },
  day: {
    top: 0x4f9fe8, mid: 0xa9d8f6, horizon: 0xffe6cf, fog: 0xdcecf8,
    sun: 0xfff1d6, sunI: 2.9, sunDir: [0.5, 0.7, -0.35],
    hemiSky: 0xbfe0ff, hemiGround: 0xfff0e0, hemiI: 1.6,
    snow: 0xffffff, snowShade: 0xb9d4f2, peak: 0xffffff, peakBase: 0x7f9fcc, stars: 0,
  },
};
