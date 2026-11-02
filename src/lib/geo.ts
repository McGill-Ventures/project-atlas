import { HOME, SEASONS } from "@/content";

// Equirectangular projection over a North America window. W x H is the map's design box.
export const W = 1000;
export const H = 470;
export const LON = [-128, -62] as const;
export const LAT = [28, 52] as const;

export const project = ([lon, lat]: readonly [number, number]) => [
  ((lon - LON[0]) / (LON[1] - LON[0])) * W,
  ((LAT[1] - lat) / (LAT[1] - LAT[0])) * H,
];

// Rough outline of the continent inside the window, only used to decide which cells are land.
const LAND: [number, number][] = [
  [-128, 52], [-127.5, 50.5], [-125, 48.5], [-124.3, 46], [-124.2, 42], [-123.8, 39.5], [-122.5, 37.5],
  [-120.6, 34.6], [-117.2, 32.6], [-114.8, 30], [-111, 28], [-97.3, 28], [-97.4, 29], [-94.5, 29.5],
  [-90, 29.2], [-89, 30.3], [-85, 29.7], [-84, 30], [-82.8, 28], [-81, 28], [-81, 29.5], [-81.4, 30.7],
  [-80.8, 32.1], [-78, 33.8], [-75.5, 35.3], [-76, 37], [-75.2, 38.5], [-74, 40.5], [-72, 41], [-70, 41.6],
  [-70.5, 43], [-68.5, 44.3], [-67, 44.8], [-65.5, 43.6], [-63.5, 44.6], [-62, 45.5], [-64.5, 46.2],
  [-64.8, 47.8], [-66.5, 49.1], [-62, 50.2], [-62, 52],
];

// The Great Lakes, carved out so the map reads as North America around Toronto.
const LAKES: [number, number][][] = [
  [[-92.1, 46.7], [-90, 47.5], [-88, 48.9], [-86, 48.8], [-84.6, 47], [-84.5, 46.5], [-87, 46.5], [-89.5, 46.8]],
  [[-87.9, 42], [-87.5, 41.6], [-86.6, 42], [-86.2, 43.3], [-86.5, 45], [-85, 45.8], [-86, 45.9], [-87.6, 45.4], [-87.8, 44]],
  [[-84.5, 45.8], [-83.5, 46.1], [-81.5, 46], [-80.3, 45.5], [-81.6, 44.4], [-82.4, 43], [-83.3, 43.9], [-83.5, 45]],
  [[-83.4, 41.7], [-81, 41.5], [-79, 42.6], [-80.5, 42.9], [-82.5, 42.1]],
  [[-79.8, 43.3], [-76.2, 43.4], [-76.3, 44.2], [-77.8, 44], [-79.5, 43.7]],
];

function inPolygon(poly: [number, number][], lon: number, lat: number) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

export const onLand = (lon: number, lat: number) => inPolygon(LAND, lon, lat) && !LAKES.some((l) => inPolygon(l, lon, lat));

export const home = project(HOME.at);
export const [toronto, sf] = SEASONS.filter((s) => s.at).map((s) => project(s.at!));

/** Point on a quadratic curve, in design-box coordinates. */
const quad = (a: number[], c: number[], b: number[], t: number) => [
  (1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t ** 2 * b[0],
  (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t ** 2 * b[1],
];

const railCtrl = [(home[0] + toronto[0]) / 2 + 6, (home[1] + toronto[1]) / 2 - 22];
const flightCtrl = [(home[0] + sf[0]) / 2, -40];
export const railAt = (t: number) => quad(home, railCtrl, toronto, t);
export const flightAt = (t: number) => quad(home, flightCtrl, sf, t);
