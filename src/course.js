import { smooth } from './util.js';

// d is metres ridden downhill. World: X = x, Z = -d, Y = height.
export const centerX = (d) => (26 * Math.sin(d / 210) + 11 * Math.sin(d / 83 + 1.7)) * smooth(140, 460, d);
export const centerSlope = (d) => (centerX(d + 1) - centerX(d - 1)) * 0.5;
export const halfWidth = (d) => 15 + 2.5 * Math.sin(d / 130 + 0.6);
export const baseY = (d) => -0.2 * d + 5 * Math.sin(d / 75) + 2.2 * Math.sin(d / 31 + 2);

export function terrainY(x, d) {
  const u = x - centerX(d);
  const a = Math.abs(u) - halfWidth(d);
  let y = baseY(d) + 0.004 * u * u;
  if (a > 0) {
    y += a < 14 ? 0.045 * a * a : 8.82 + 1.26 * (a - 14);
    y += 0.35 * Math.sin(x * 0.31 + d * 0.07) * Math.sin(d * 0.19) * Math.min(1, a / 5);
  }
  return y;
}

// Kickers add height on top of the terrain; the lip ends in a drop, and the
// physics turns that drop into a launch.
const ramps = [];
export const addRamp = (r) => ramps.push(r);
export const dropRamps = (keep) => {
  for (let i = ramps.length - 1; i >= 0; i--) if (!keep(ramps[i])) ramps.splice(i, 1);
};
export function rampAt(x, d) {
  for (let i = 0; i < ramps.length; i++) {
    const r = ramps[i];
    if (d >= r.d && d <= r.d + r.len && Math.abs(x - r.x) <= r.w * 0.5) return r;
  }
  return null;
}
// the first kicker that starts within `reach` metres ahead of d
export const nextRamp = (d, reach) => ramps.find((r) => r.d > d && r.d - d < reach) || null;
export const rampH = (r, d) => r.h * Math.pow((d - r.d) / r.len, 1.6);
export function groundY(x, d) {
  const r = rampAt(x, d);
  return terrainY(x, d) + (r ? rampH(r, d) : 0);
}
