// Regenerates src/lib/land-mask.ts from Natural Earth data. Run from an empty scratch folder:
//   npm i --no-save d3-geo@3 topojson-client@3 world-atlas@2
//   curl -L -o lakes.geojson https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@v5.1.2/geojson/ne_50m_lakes.geojson
//   node <repo>/scripts/gen-land-mask.cjs lakes.geojson <repo>/src/lib/land-mask.ts
const fs = require("fs");
const d3 = require("d3-geo");
const topo = require("topojson-client");
const landTopo = require("world-atlas/land-50m.json");
const [lakesPath, outPath] = process.argv.slice(2);

const W = 1000, H = 600, STEP = 4;
const WIN = { x0: -140, x1: -48, y0: 18, y1: 64 };
const inWin = (f) => { const [[x0, y0], [x1, y1]] = d3.geoBounds(f); return x1 > WIN.x0 && x0 < WIN.x1 && y1 > WIN.y0 && y0 < WIN.y1; };

const landMulti = topo.feature(landTopo, landTopo.objects.land);
const polys = (landMulti.geometry ? [landMulti] : landMulti.features).flatMap((f) =>
  f.geometry.type === "MultiPolygon" ? f.geometry.coordinates.map((c) => ({ type: "Feature", geometry: { type: "Polygon", coordinates: c } })) : [f]);
const land = polys.filter(inWin);
const lakes = JSON.parse(fs.readFileSync(lakesPath, "utf8")).features.filter((f) => inWin(f) && d3.geoArea(f) > 2e-5);

// Lambert conformal conic, the usual projection for maps of North America.
const proj = d3.geoConicConformal().parallels([33, 45]).rotate([96, 0]);
const frame = { type: "MultiPoint", coordinates: [[-126, 27], [-64, 27], [-128, 52], [-58, 50], [-96, 55], [-96, 25]] };
proj.fitExtent([[30, 30], [W - 30, H - 30]], frame);

const cols = W / STEP, rows = H / STEP;
const bits = new Uint8Array(Math.ceil((cols * rows) / 8));
let count = 0;
for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
  const ll = proj.invert([c * STEP + STEP / 2, r * STEP + STEP / 2]);
  if (!ll) continue;
  const onLand = land.some((f) => d3.geoContains(f, ll)) && !lakes.some((f) => d3.geoContains(f, ll));
  if (onLand) { const i = r * cols + c; bits[i >> 3] |= 1 << (i & 7); count++; }
}
const pt = (lon, lat) => proj([lon, lat]).map((v) => Math.round(v * 10) / 10);
const out = `// Generated from Natural Earth land (50m) and lakes (50m), public domain, via d3-geo.
// Lambert conformal conic over North America. Do not edit by hand: regenerate instead.
export const MAP_W = ${W};
export const MAP_H = ${H};
export const MASK_STEP = ${STEP};
export const MASK_COLS = ${cols};
export const MASK_ROWS = ${rows};
export const MASK = "${Buffer.from(bits).toString("base64")}";
export const CITY_XY = {
  montreal: [${pt(-73.57, 45.5)}],
  toronto: [${pt(-79.38, 43.65)}],
  newYork: [${pt(-74.0, 40.71)}],
  sanFrancisco: [${pt(-122.42, 37.77)}],
} as const;
`;
fs.writeFileSync(outPath, out);
console.log({ land: land.length, lakes: lakes.length, cols, rows, landCells: count, bytes: bits.length });
