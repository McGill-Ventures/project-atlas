import { CITY_XY, MAP_H, MAP_W, MASK, MASK_COLS, MASK_ROWS, MASK_STEP } from "./land-mask";

// Map design box. Positions are in this box; the canvas scales it to whatever width it gets.
export const W = MAP_W;
export const H = MAP_H;

// Natural Earth land minus lakes, sampled every MASK_STEP design pixels (see scripts/gen-land-mask.cjs).
const bits = Uint8Array.from(atob(MASK), (c) => c.charCodeAt(0));

/** Whether a point in the design box is land. */
export function isLand(x: number, y: number) {
  const c = Math.floor(x / MASK_STEP);
  const r = Math.floor(y / MASK_STEP);
  if (c < 0 || r < 0 || c >= MASK_COLS || r >= MASK_ROWS) return false;
  const i = r * MASK_COLS + c;
  return (bits[i >> 3] & (1 << (i & 7))) !== 0;
}

export const home = [...CITY_XY.montreal];
export const toronto = [...CITY_XY.toronto];
export const sf = [...CITY_XY.sanFrancisco];
export const newYork = [...CITY_XY.newYork];

/** Point on a quadratic curve, in design-box coordinates. */
const quad = (a: number[], c: number[], b: number[], t: number) => [
  (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t ** 2 * b[0],
  (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t ** 2 * b[1],
];

const railCtrl = [(home[0] + toronto[0]) / 2 + 6, (home[1] + toronto[1]) / 2 - 24];
const flightCtrl = [(home[0] + sf[0]) / 2, Math.min(home[1], sf[1]) - 190];
export const railAt = (t: number) => quad(home, railCtrl, toronto, t);
export const flightAt = (t: number) => quad(home, flightCtrl, sf, t);
