import { SF_PLACES } from "@/content";
import styles from "./SfMap.module.css";

// The frame in 200 m blocks, north up: 104 x 60 from 122.545°W 37.833°N, latitude-corrected so blocks are square.
const COLS = 104;
const ROWS = 60;
const at = (lat: number, lon: number): [number, number] => [(lon + 122.545) * 440, (37.833 - lat) * 555];

// A schematic shoreline, clockwise from the south-west county line, not survey data. Land runs off the bottom edge.
const SHORE = [
  [37.708, -122.502], [37.72, -122.504], [37.735, -122.507], [37.75, -122.5085], [37.765, -122.5105],
  [37.775, -122.5115], [37.78, -122.513], [37.786, -122.505], [37.788, -122.492], [37.793, -122.485],
  [37.8085, -122.4775], [37.806, -122.465], [37.8045, -122.449], [37.8075, -122.437], [37.808, -122.429],
  [37.8085, -122.42], [37.809, -122.412], [37.8085, -122.404], [37.803, -122.399], [37.799, -122.3965],
  [37.7955, -122.3925], [37.79, -122.388], [37.784, -122.387], [37.779, -122.387], [37.772, -122.386],
  [37.765, -122.385], [37.76, -122.383], [37.753, -122.383], [37.745, -122.38], [37.738, -122.371],
  [37.729, -122.359], [37.724, -122.36], [37.718, -122.37], [37.713, -122.382], [37.708, -122.392],
  [37.7083, -122.41], [37.7083, -122.43], [37.7083, -122.45], [37.7083, -122.47], [37.708, -122.485],
].map(([lat, lon]) => at(lat, lon));
const ISLAND = at(37.81, -122.362);
// Presidio, Golden Gate Park and the Panhandle, as boxes clipped to the land
const PARKS = [
  [at(37.8105, -122.4846), at(37.786, -122.4467)],
  [at(37.774, -122.511), at(37.764, -122.4537)],
  [at(37.774, -122.4537), at(37.771, -122.443)],
];
const STREET = [at(37.7955, -122.3937), at(37.7625, -122.4351)] as const; // Market Street
const BRIDGES = [
  [at(37.8086, -122.4757), at(37.8335, -122.4797)], // Golden Gate Bridge, running off the top edge
  [at(37.7885, -122.388), at(37.809, -122.365)], // Bay Bridge west span
] as const;

function inShore(x: number, y: number) {
  let hit = false;
  for (let i = 0, j = SHORE.length - 1; i < SHORE.length; j = i++) {
    const [xi, yi] = SHORE[i];
    const [xj, yj] = SHORE[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

// The blocks along a segment, one per step on its long axis, so lines come out as pixel stairs
function blocks([x0, y0]: readonly [number, number], [x1, y1]: readonly [number, number]) {
  const steps = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)));
  return Array.from({ length: steps + 1 }, (_, i) => [
    Math.floor(x0 + ((x1 - x0) * i) / steps),
    Math.floor(y0 + ((y1 - y0) * i) / steps),
  ]);
}

const WATER = 0;
const LAND = 1;
const PARK = 2;
const ROAD = 3;
const BRIDGE = 4;
const grid = Array.from({ length: ROWS }, (_, y) =>
  Array.from({ length: COLS }, (_, x): number => {
    const [cx, cy] = [x + 0.5, y + 0.5];
    if (Math.hypot(cx - ISLAND[0], cy - ISLAND[1]) < 2.2) return LAND;
    if (!inShore(cx, cy)) return WATER;
    return PARKS.some(([[l, t], [r, b]]) => cx > l && cx < r && cy > t && cy < b) ? PARK : LAND;
  }),
);
const paint = (tone: number, a: readonly [number, number], b: readonly [number, number]) =>
  blocks(a, b).forEach(([x, y]) => grid[y]?.[x] !== undefined && (grid[y][x] = tone));
paint(ROAD, ...STREET);
BRIDGES.forEach(([a, b]) => paint(BRIDGE, a, b));

// One path per tone, drawn as horizontal runs of blocks
const runs = (keep: (tone: number) => boolean) =>
  grid
    .flatMap((row, y) => {
      const out: string[] = [];
      for (let x = 0; x < COLS; x++) {
        if (!keep(row[x])) continue;
        const start = x;
        while (x + 1 < COLS && keep(row[x + 1])) x++;
        out.push(`M${start} ${y}h${x - start + 1}v1h${start - x - 1}z`);
      }
      return out;
    })
    .join("");
const SOLID = runs((tone) => tone !== WATER);
const GREEN = runs((tone) => tone === PARK);
const ROADS = runs((tone) => tone === ROAD);
const SPANS = runs((tone) => tone === BRIDGE);

// Where each tag sits, in blocks, and which side of its leader it hangs on. Same order as SF_PLACES.
const TAGS: { to: [number, number]; side: "left" | "right" }[] = [
  { to: [27, 12], side: "left" },
  { to: [52, 8], side: "right" },
  { to: [74, 22], side: "right" },
  { to: [74, 29.5], side: "right" },
  { to: [50, 28.5], side: "left" },
  { to: [59, 42.5], side: "left" },
  { to: [74, 37], side: "right" },
  { to: [74, 44.5], side: "right" },
];

const pct = ([x, y]: [number, number]) => ({ left: `${(x / COLS) * 100}%`, top: `${(y / ROWS) * 100}%` });
const LETTERS = "ABCDEFGH";

const PINS = SF_PLACES.map((place, i) => {
  const from = at(place.lat, place.lon);
  const { to, side } = TAGS[i];
  return { ...place, from, to, side, letter: LETTERS[i], leader: `M${from[0]} ${from[1]}V${to[1]}H${to[0]}` };
});

export function SfMap({ className }: { className?: string }) {
  return (
    <figure className={[styles.map, className].filter(Boolean).join(" ")} data-reveal="pins">
      <div className="block" style={{ "--d": "8px" } as React.CSSProperties}>
        <div className={`notch ${styles.plate}`} style={{ "--n": "6px" } as React.CSSProperties}>
          <div className={`notch ${styles.chart}`} style={{ "--n": "6px" } as React.CSSProperties} aria-hidden="true">
            <svg viewBox={`0 0 ${COLS} ${ROWS}`} shapeRendering="crispEdges" focusable="false">
              <path className={styles.shadow} d={SOLID} transform="translate(0.5 0.5)" />
              <path className={styles.land} d={SOLID} />
              <path className={styles.park} d={GREEN} />
              <path className={styles.road} d={ROADS} />
              <path className={styles.bridge} d={SPANS} />
              {PINS.map(({ name, leader }, i) => (
                <path key={name} className={styles.leader} d={leader} style={{ "--i": i } as React.CSSProperties} />
              ))}
            </svg>
            <span className={`label ${styles.sea}`}>
              Pacific
              <br />
              Ocean
            </span>
            <span className={`label ${styles.bay}`}>
              San Francisco
              <br />
              Bay
            </span>
            <span className={`label ${styles.north}`}>N</span>
            {PINS.map(({ name, note, from, to, side, letter }, i) => (
              <span key={name} style={{ "--i": i } as React.CSSProperties}>
                <i className={styles.marker} style={pct(from)} />
                <span className={`${styles.tag} ${styles[side]}`} style={pct(to)}>
                  <b className={`label ${styles.letter}`}>{letter}</b>
                  <span className={styles.name}>{name}</span>
                  <span className={`label ${styles.note}`}>{note}</span>
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption>
        <span className={`label ${styles.caption}`}>Where builders gather</span>
        <ul className={styles.legend}>
          {PINS.map(({ name, note, letter }) => (
            <li key={name}>
              <b className={`label ${styles.letter}`} aria-hidden="true">
                {letter}
              </b>
              <span className={styles.name}>{name}</span>
              <span className={`label ${styles.note}`}>{note}</span>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
