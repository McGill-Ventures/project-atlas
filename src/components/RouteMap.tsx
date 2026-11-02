import { Check, MapPin, Plane, TrainFront } from "lucide-react";
import { HOME, SEASONS, type Season } from "@/content";
import { H, W, home, sf, toronto } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { AsciiMap } from "./AsciiMap";

/** Where Atlas has been and where it goes next, drawn in characters like Graypass's artwork. */
export function RouteMap() {
  return (
    <div>
      <div className="relative mx-auto max-w-5xl">
        <AsciiMap label="Map: Season 1 went by train from Montréal to Toronto. Season 2 flies from Montréal to San Francisco." />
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
