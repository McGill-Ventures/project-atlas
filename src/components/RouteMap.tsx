import { Check, MapPin, Plane, TrainFront } from "lucide-react";
import { HOME, SEASONS, type Season } from "@/content";
import { cn } from "@/lib/utils";

// Equirectangular projection over a North America window, sized to the SVG viewBox.
const W = 1000;
const H = 470;
const LON = [-128, -62];
const LAT = [28, 52];
const project = ([lon, lat]: readonly [number, number]) => [
  ((lon - LON[0]) / (LON[1] - LON[0])) * W,
  ((LAT[1] - lat) / (LAT[1] - LAT[0])) * H,
];

// Rough outline of the continent inside the window, only used to decide where land dots go.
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

const onLand = (lon: number, lat: number) => inPolygon(LAND, lon, lat) && !LAKES.some((l) => inPolygon(l, lon, lat));

const DOTS: number[][] = [];
for (let lat = LAT[1] - 0.4; lat > LAT[0]; lat -= 0.8) {
  for (let lon = LON[0] + 0.5; lon < LON[1]; lon += 1.1) {
    if (onLand(lon, lat)) DOTS.push(project([lon, lat]));
  }
}

const home = project(HOME.at);
const [toronto, sf] = SEASONS.filter((s) => s.at).map((s) => project(s.at!));
const RAIL = `M${home[0]} ${home[1]} Q${(home[0] + toronto[0]) / 2 + 6} ${(home[1] + toronto[1]) / 2 - 22} ${toronto[0]} ${toronto[1]}`;
const FLIGHT = `M${home[0]} ${home[1]} Q${(home[0] + sf[0]) / 2} -40 ${sf[0]} ${sf[1]}`;

/** Where Atlas has been and where it goes next, drawn on a dotted map. */
export function RouteMap() {
  return (
    <div>
      <div className="relative mx-auto max-w-5xl">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="Map: Season 1 went by train from McGill to Toronto. Season 2 flies from McGill to San Francisco.">
          <defs>
            <radialGradient id="route-fade" cx="50%" cy="50%" r="60%">
              <stop offset="0.6" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </radialGradient>
            <mask id="route-mask">
              <rect width={W} height={H} fill="url(#route-fade)" />
            </mask>
          </defs>
          <g fill="#d5c4ec" fillOpacity="0.26" mask="url(#route-mask)">
            {DOTS.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="2" />
            ))}
          </g>

          {/* Season 1: rails with ties. */}
          <path d={RAIL} fill="none" stroke="#a989cc" strokeWidth="2" />
          <path d={RAIL} fill="none" stroke="#a989cc" strokeOpacity="0.6" strokeWidth="9" strokeDasharray="2 7" />

          {/* Season 2: a flowing flight arc with a plane flying it. */}
          <path d={FLIGHT} fill="none" stroke="#f5b971" strokeOpacity="0.25" strokeWidth="6" />
          <path d={FLIGHT} fill="none" stroke="#f5b971" strokeWidth="2" strokeDasharray="7 9" className="route-flow" />
          <g className="route-plane">
            <PlaneGlyph />
            <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path={FLIGHT} />
          </g>
          <g className="route-plane-still" transform={`translate(${(home[0] + sf[0]) / 2} 43)`}>
            <PlaneGlyph flip />
          </g>

          <Marker at={home} tone="home" />
          <Marker at={toronto} tone="past" />
          <Marker at={sf} tone="now" />
        </svg>

        <Label at={home} align="above" title={HOME.city} note="Home base" />
        <Label at={toronto} align="below" title="Toronto" note="Season 1" />
        <Label at={sf} align="below" title="San Francisco" note="Season 2" accent />
      </div>

      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {SEASONS.map((s) => (
          <SeasonCard key={s.season} season={s} />
        ))}
      </ol>
    </div>
  );
}

function PlaneGlyph({ flip }: { flip?: boolean }) {
  // Nose points along +x so animateMotion's rotate="auto" faces it down the path.
  return (
    <path
      transform={flip ? "scale(-1 1)" : undefined}
      d="M14 0 L4 -2 L-2 -11 L-5 -11 L-1 -2 L-8 -1.5 L-11 -5 L-13 -5 L-11 0 L-13 5 L-11 5 L-8 1.5 L-1 2 L-5 11 L-2 11 L4 2 Z"
      fill="#fde3b8"
    />
  );
}

function Marker({ at, tone }: { at: number[]; tone: "home" | "past" | "now" }) {
  const [x, y] = at;
  if (tone === "now")
    return (
      <g>
        <circle cx={x} cy={y} r="18" fill="#f5b971" fillOpacity="0.25" className="route-pulse" />
        <circle cx={x} cy={y} r="8" fill="#f5b971" />
      </g>
    );
  return <circle cx={x} cy={y} r={tone === "home" ? 7 : 8} fill={tone === "home" ? "#f6f2fb" : "#a989cc"} stroke="#07050b" strokeWidth="3" />;
}

function Label({ at, align, title, note, accent }: { at: number[]; align: "above" | "below"; title: string; note: string; accent?: boolean }) {
  const [x, y] = at;
  return (
    <div
      className={cn(
        "pointer-events-none absolute text-xs leading-tight sm:text-sm",
        align === "above"
          ? "-translate-x-1/2 -translate-y-[calc(100%+14px)] text-center sm:translate-x-5 sm:-translate-y-1/2 sm:text-left"
          : "-translate-x-1/2 translate-y-4 text-center sm:translate-y-5",
      )}
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
    >
      <p className={cn("font-semibold whitespace-nowrap", accent ? "text-gold-200" : "text-atlas-50")}>{title}</p>
      <p className="whitespace-nowrap text-subtle">{note}</p>
    </div>
  );
}

const MODE = { train: TrainFront, plane: Plane, next: MapPin };

function SeasonCard({ season: s }: { season: Season }) {
  const Icon = MODE[s.mode];
  const now = s.status === "Boarding now";
  const next = s.status === "Next";
  return (
    <li
      className={cn(
        "card-hover flex flex-col rounded-card border p-6",
        now ? "border-gold-400/45 bg-gold-400/[0.06] shadow-[0_0_40px_-18px_rgba(245,185,113,0.6)]" : next ? "border-dashed border-line" : "border-line bg-surface",
      )}
    >
      <div className="flex items-center justify-between">
        <span className={cn("grid size-10 place-items-center rounded-lg", now ? "bg-gold-400/15 text-gold-300" : "bg-atlas-500/15 text-atlas-300")}>
          <Icon className="size-5" />
        </span>
        <span
          className={cn(
            "flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold",
            now ? "bg-gold-400/15 text-gold-200" : next ? "text-subtle" : "bg-white/[0.06] text-muted",
          )}
        >
          {now && <span className="size-1.5 animate-pulse rounded-full bg-gold-300" />}
          {s.status === "Landed" && <Check className="size-3.5" />}
          {s.status}
        </span>
      </div>
      <p className="mt-5 text-sm font-semibold text-subtle">{s.season}</p>
      <p className={cn("font-display text-2xl", now && "text-gold-200", next && "text-muted")}>{s.city}</p>
      <ul className="mt-4 space-y-1.5 text-sm text-muted">
        {s.facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </li>
  );
}
