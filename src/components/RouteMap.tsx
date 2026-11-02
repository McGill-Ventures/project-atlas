"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Plane, PlaneTakeoff, TrainFront } from "lucide-react";
import { HOME, MAP_CITIES, SEASONS, type Season } from "@/content";
import { H, W, home, newYork, sf, toronto } from "@/lib/geo";
import { cn } from "@/lib/utils";
import { AsciiMap, type MapFocus } from "./AsciiMap";

/** The map and its departures board work as one instrument: hover a row, its route lights up. */
export function RouteMap() {
  const [focus, setFocus] = useState<MapFocus>(null);
  return (
    <div>
      <div className="relative">
        <div className="relative mx-auto max-w-5xl">
          <AsciiMap
            focus={focus}
            label="Map of North America: Season 1 went by train from Montréal to Toronto. Season 2 flies from Montréal to San Francisco."
          />
          {/* Montréal's label shares New York's left edge so the two read as one column. */}
          <Label at={[newYork[0], home[1]]} align="right" title={HOME.city} note="Home base" />
          <Label at={toronto} align="below" title="Toronto" note="Season 1" dim={focus === "flight"} />
          <Label
            at={newYork}
            align="right"
            title={MAP_CITIES.newYork.city}
            note={km(MAP_CITIES.newYork.km)}
            dim={!!focus}
            quiet
            className="max-sm:hidden"
          />
          <Label at={sf} align="below" title="San Francisco" note="Season 2" accent dim={focus === "rail"} />
        </div>
        {/* From xl the lists sit in the gutters beside the map, clear of the coastlines. */}
        <Beyond side="west" className="absolute top-[10%] left-0 max-xl:hidden" />
        <Beyond side="east" className="absolute top-[10%] right-0 max-xl:hidden" />
      </div>
      <div className="mt-4 flex justify-between gap-6 xl:hidden">
        <Beyond side="west" />
        <Beyond side="east" withNewYork />
      </div>
      <DeparturesBoard focus={focus} onFocus={setFocus} />
    </div>
  );
}

const km = (n: number) => `${n.toLocaleString("en-CA")} km`;

/** The reel's overseas cities, pinned to the edge they lie beyond, with their distance from Montréal. */
function Beyond({
  side,
  withNewYork,
  className,
}: {
  side: "west" | "east";
  withNewYork?: boolean;
  className?: string;
}) {
  const Arrow = side === "west" ? ArrowLeft : ArrowRight;
  // On phones New York's map label has no room, so it joins this list instead.
  const cities = withNewYork ? [{ ...MAP_CITIES.newYork, phoneOnly: true }, ...MAP_CITIES[side]] : MAP_CITIES[side];
  return (
    <ul
      aria-label={side === "west" ? "Beyond the Pacific" : "Beyond the Atlantic"}
      className={cn(
        "space-y-1.5 text-xs [text-shadow:0_0_2px_var(--color-ink),0_0_10px_var(--color-ink)]",
        side === "east" && "text-right",
        className,
      )}
    >
      {cities.map((c) => (
        <li
          key={c.city}
          className={cn(
            "flex items-baseline gap-1.5 whitespace-nowrap",
            side === "east" && "justify-end",
            "phoneOnly" in c && "sm:hidden",
          )}
        >
          {side === "west" && <Arrow aria-hidden className="size-3 self-center text-atlas-300" />}
          <span className="text-atlas-200">{c.city}</span>
          <span className="text-subtle tabular-nums">{km(c.km)}</span>
          {side === "east" && <Arrow aria-hidden className="size-3 self-center text-atlas-300" />}
        </li>
      ))}
    </ul>
  );
}

function Label({
  at,
  align,
  title,
  note,
  accent,
  dim,
  quiet,
  className,
}: {
  at: number[];
  align: "right" | "below";
  title: string;
  note: string;
  accent?: boolean;
  dim?: boolean;
  /** A city on the map that is not a season stop. */
  quiet?: boolean;
  className?: string;
}) {
  const [x, y] = at;
  return (
    <div
      className={cn(
        "pointer-events-none absolute text-xs leading-tight transition-opacity duration-300 [text-shadow:0_0_2px_var(--color-ink),0_0_4px_var(--color-ink),0_0_10px_var(--color-ink),0_0_18px_var(--color-ink)] sm:text-sm",
        align === "right"
          ? "translate-x-3 -translate-y-1/2 sm:translate-x-5"
          : "-translate-x-1/2 translate-y-4 text-center sm:translate-y-5",
        quiet && "text-xs",
        className,
        dim && "opacity-35",
      )}
      style={{ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` }}
    >
      <p
        className={cn(
          "whitespace-nowrap",
          quiet ? "font-medium text-atlas-200/80" : "font-semibold",
          accent ? "text-white" : !quiet && "text-atlas-200",
        )}
      >
        {title}
      </p>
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
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Montreal",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const RIDE_ICON = { rail: TrainFront, flight: Plane };
// Stacked rows on small screens. Between lg and xl the Cohort column drops so the destination tiles fit.
const COLS =
  "lg:grid-cols-[5.5rem_minmax(0,1fr)_9rem_6.5rem_8.5rem] xl:grid-cols-[6rem_minmax(0,1fr)_10rem_8.5rem_7rem_9.5rem]";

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
        <div role="row" className={cn("hidden gap-4 px-7 pt-4 pb-2 text-xs text-subtle lg:grid", COLS)}>
          {["Season", "Destination", "When", "By", "Cohort", "Status"].map((h) => (
            <span key={h} role="columnheader" className={cn(h === "Cohort" && "max-xl:hidden")}>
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
            active={focus === s.route}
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
  // Season 2 is the one boarding: it gets the lit row, the big tiles and the call to action.
  const boarding = s.status === "Boarding";
  const Ride = RIDE_ICON[s.route];
  return (
    <div
      role="row"
      tabIndex={0}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      className={cn(
        "relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-t px-5 transition-colors duration-300 sm:px-7 lg:gap-4",
        COLS,
        boarding
          ? "border-atlas-300/25 bg-[linear-gradient(90deg,rgba(126,78,191,0.2),rgba(126,78,191,0.06)_60%,transparent)] py-6 lg:py-8"
          : cn("border-line py-5", active ? "bg-white/[0.045]" : "hover:bg-white/[0.03]"),
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0 left-0 w-0.5 transition-opacity duration-300",
          boarding ? "bg-atlas-100 opacity-100 shadow-[0_0_12px_2px_rgba(213,196,236,0.55)]" : "bg-atlas-300",
          !boarding && (active ? "opacity-100" : "opacity-0"),
        )}
      />
      <span
        role="cell"
        className={cn("text-sm max-lg:row-start-1", boarding ? "font-medium text-atlas-100" : "text-subtle")}
      >
        {s.season}
      </span>
      <span role="cell" className="flex gap-[3px] max-lg:col-span-2 max-lg:row-start-2" aria-label={s.city}>
        {[...s.board].map((ch, i) => (
          <Flap
            key={i}
            ch={ch}
            big={boarding}
            settled={step === null || step >= 8 + row * 6 + i * 1.6}
            tone={boarding ? "bright" : "violet"}
          />
        ))}
      </span>
      <span
        role="cell"
        className={cn("text-sm max-lg:col-span-2 max-lg:row-start-3", boarding ? "text-white" : "text-muted")}
      >
        {s.when}
      </span>
      <span
        role="cell"
        className={cn(
          "flex items-center gap-2 text-sm whitespace-nowrap max-lg:hidden",
          boarding ? "text-white" : "text-muted",
        )}
      >
        <Ride className={cn("size-4", boarding ? "text-atlas-100" : "text-atlas-300")} />
        {s.ride}
      </span>
      <span role="cell" className={cn("text-sm max-xl:hidden", boarding ? "text-white" : "text-muted")}>
        {s.cohort}
      </span>
      <span
        role="cell"
        className="flex flex-col items-end gap-2 max-lg:col-start-2 max-lg:row-start-1 max-lg:justify-self-end lg:items-start"
      >
        <span className="flex items-center gap-2 text-sm font-medium">
          <span
            className={cn(
              "size-2 rounded-full",
              boarding ? "animate-pulse bg-atlas-100 shadow-[0_0_10px_2px_rgba(213,196,236,0.6)]" : "bg-atlas-300",
            )}
          />
          <span className={boarding ? "text-white" : "text-atlas-300"}>{boarding ? "Now boarding" : s.status}</span>
        </span>
        {boarding && (
          <a
            href="#season-2"
            className="group inline-flex items-center gap-1.5 text-sm text-atlas-200 transition-colors hover:text-white max-lg:hidden"
          >
            Join Season 2
            <ArrowRight aria-hidden className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        )}
      </span>
    </div>
  );
}

/** One split-flap tile. While unsettled it shows a random letter, then lands on its own. */
function Flap({ ch, settled, tone, big }: { ch: string; settled: boolean; tone: "bright" | "violet"; big?: boolean }) {
  const shown = settled || ch === " " ? ch : FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)];
  return (
    <span
      aria-hidden
      className={cn(
        "font-display relative grid h-[1.6em] w-[1.15em] shrink-0 place-items-center rounded-[3px] leading-none font-medium",
        big ? "text-base sm:text-2xl lg:text-xl xl:text-2xl" : "text-[0.85rem] sm:text-base",
        ch === " "
          ? "bg-transparent"
          : big
            ? "bg-[#1d1729] shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]"
            : "bg-[#17131f] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
        settled ? (tone === "bright" ? "text-white" : "text-atlas-300") : "text-white/50",
      )}
    >
      {shown}
      {ch !== " " && <span className="absolute inset-x-0 top-1/2 h-px bg-black/50" />}
    </span>
  );
}
