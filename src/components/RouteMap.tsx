"use client";

import { useEffect, useRef, useState } from "react";
import { HelpCircle, Plane, PlaneTakeoff, TrainFront } from "lucide-react";
import { HOME, SEASONS, type Season } from "@/content";
import { H, W, home, sf, toronto } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { AsciiMap, type MapFocus } from "./AsciiMap";

/** The map and its departures board work as one instrument: hover a row, its route lights up. */
export function RouteMap() {
  const [focus, setFocus] = useState<MapFocus>(null);
  return (
    <div>
      <div className="relative mx-auto max-w-5xl">
        <AsciiMap
          focus={focus}
          label="Map of North America: Season 1 went by train from Montréal to Toronto. Season 2 flies from Montréal to San Francisco."
        />
        <Label at={home} align="above" title={HOME.city} note="Home base" />
        <Label at={toronto} align="below" title="Toronto" note="Season 1" dim={focus === "flight"} />
        <Label at={sf} align="below" title="San Francisco" note="Season 2" accent dim={focus === "rail"} />
      </div>
      <DeparturesBoard focus={focus} onFocus={setFocus} />
    </div>
  );
}

function Label({
  at,
  align,
  title,
  note,
  accent,
  dim,
}: {
  at: number[];
  align: "above" | "below";
  title: string;
  note: string;
  accent?: boolean;
  dim?: boolean;
}) {
  const [x, y] = at;
  return (
    <div
      className={cn(
        "pointer-events-none absolute text-xs leading-tight transition-opacity duration-300 [text-shadow:0_0_2px_var(--color-ink),0_0_10px_var(--color-ink),0_0_18px_var(--color-ink)] sm:text-sm",
        align === "above"
          ? "-translate-x-1/2 -translate-y-[calc(100%+14px)] text-center sm:translate-x-5 sm:-translate-y-1/2 sm:text-left"
          : "-translate-x-1/2 translate-y-4 text-center sm:translate-y-5",
        dim && "opacity-35",
      )}
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
    >
      <p className={cn("font-semibold whitespace-nowrap", accent ? "text-white" : "text-atlas-200")}>{title}</p>
      <p className="whitespace-nowrap text-subtle">{note}</p>
    </div>
  );
}

const FLAP_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const STEP_MS = 55;

/** Steps since the board scrolled into view, ticking until every tile has settled. Null means settled. */
function useFlip(ref: React.RefObject<HTMLElement | null>, totalSteps: number) {
  const [step, setStep] = useState<number | null>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        let n = 0;
        timer = window.setInterval(() => {
          n++;
          setStep(n >= totalSteps ? null : n);
          if (n >= totalSteps) clearInterval(timer);
        }, STEP_MS);
      },
      { threshold: 0.4 },
    );
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [ref, totalSteps]);
  return step;
}

function useMontrealClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Montreal", hour: "2-digit", minute: "2-digit", hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const RIDE_ICON = { rail: TrainFront, flight: Plane };
const COLS = "md:grid-cols-[6rem_minmax(0,1fr)_10rem_8.5rem_7rem_9.5rem]";

/** Seasons as an airport departures board: split-flap destinations, status lights, a live Montréal clock. */
function DeparturesBoard({ focus, onFocus }: { focus: MapFocus; onFocus: (f: MapFocus) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const step = useFlip(ref, 44);
  const clock = useMontrealClock();

  return (
    <div ref={ref} className="mt-12 overflow-hidden rounded-card border border-line bg-[#0b0910]">
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
        <p className="font-display flex items-center gap-3 text-base sm:text-lg">
          <PlaneTakeoff className="size-5 text-atlas-300" />
          Departures from Montréal
        </p>
        <p className="text-sm text-subtle">
          <span className="max-sm:hidden">Montréal </span>
          <span className="font-display text-atlas-100 tabular-nums">{clock}</span>
        </p>
      </div>

      <div role="table" aria-label="Atlas seasons">
        <div role="row" className={cn("hidden gap-4 px-7 pt-4 pb-2 text-xs text-subtle md:grid", COLS)}>
          {["Season", "Destination", "When", "By", "Cohort", "Status"].map((h) => (
            <span key={h} role="columnheader">
              {h}
            </span>
          ))}
        </div>
        {SEASONS.map((s, row) => (
          <BoardRow
            key={s.season}
            season={s}
            row={row}
            step={step}
            active={!!s.route && focus === s.route}
            onEnter={() => onFocus(s.route)}
            onLeave={() => onFocus(null)}
          />
        ))}
      </div>
    </div>
  );
}

function BoardRow({
  season: s,
  row,
  step,
  active,
  onEnter,
  onLeave,
}: {
  season: Season;
  row: number;
  step: number | null;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  const boarding = s.status === "Boarding";
  const landed = s.status === "Landed";
  const Ride = s.route ? RIDE_ICON[s.route] : HelpCircle;
  return (
    <div
      role="row"
      tabIndex={0}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className={cn(
        "relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-t border-line px-5 py-5 transition-colors duration-300 sm:px-7 md:gap-4",
        COLS,
        active ? "bg-white/[0.045]" : "hover:bg-white/[0.03]",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0 left-0 w-0.5 transition-opacity duration-300",
          boarding ? "bg-atlas-100" : "bg-atlas-300",
          active ? "opacity-100" : "opacity-0",
        )}
      />
      <span role="cell" className="text-sm text-subtle max-md:row-start-1">
        {s.season}
      </span>
      <span role="cell" className="flex gap-[3px] max-md:col-span-2 max-md:row-start-2" aria-label={s.city}>
        {[...s.board].map((ch, i) => (
          <Flap
            key={i}
            ch={ch}
            settled={step === null || step >= 8 + row * 6 + i * 1.6}
            tone={boarding ? "bright" : landed ? "violet" : "muted"}
          />
        ))}
      </span>
      <span role="cell" className="text-sm text-muted max-md:col-span-2 max-md:row-start-3">
        {s.when}
      </span>
      <span role="cell" className="flex items-center gap-2 text-sm whitespace-nowrap text-muted max-md:hidden">
        <Ride className={cn("size-4", boarding ? "text-atlas-100" : "text-atlas-300")} />
        {s.ride}
      </span>
      <span role="cell" className="text-sm text-muted max-md:hidden">
        {s.cohort}
      </span>
      <span role="cell" className="flex items-center gap-2 text-sm font-medium max-md:col-start-2 max-md:row-start-1 max-md:justify-self-end">
        <span
          className={cn(
            "size-2 rounded-full",
            boarding && "animate-pulse bg-atlas-100 shadow-[0_0_10px_2px_rgba(213,196,236,0.6)]",
            landed && "bg-atlas-300",
            !boarding && !landed && "border border-white/40",
          )}
        />
        <span className={boarding ? "text-white" : landed ? "text-atlas-300" : "text-subtle"}>{s.status}</span>
      </span>
    </div>
  );
}

/** One split-flap tile. While unsettled it shows a random letter, then lands on its own. */
function Flap({ ch, settled, tone }: { ch: string; settled: boolean; tone: "bright" | "violet" | "muted" }) {
  const shown = settled || ch === " " ? ch : FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
  return (
    <span
      aria-hidden
      className={cn(
        "font-display relative grid h-[1.6em] w-[1.15em] shrink-0 place-items-center rounded-[3px] text-[0.95rem] leading-none font-medium sm:text-lg",
        ch === " " ? "bg-transparent" : "bg-[#17131f] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
        settled ? (tone === "bright" ? "text-white" : tone === "violet" ? "text-atlas-300" : "text-subtle") : "text-white/50",
      )}
    >
      {shown}
      {ch !== " " && <span className="absolute inset-x-0 top-1/2 h-px bg-black/50" />}
    </span>
  );
}
