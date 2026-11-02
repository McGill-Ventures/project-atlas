"use client";

import { useEffect, useRef } from "react";
import { W, flightAt, home, isLand, railAt, sf, toronto } from "@/lib/geo";

export type MapFocus = "rail" | "flight" | null;

// Lighter to denser, the way Graypass shades its artwork.
const RAMP = " .:-=+*#%@";
// Land stops at "#", so "@" stays reserved for cities and the plane.
const LAND_TOP = 7;
const FLIGHT_SECONDS = 7;

type Cell = { x: number; y: number; d: number; kind: "land" | "rail" | "flight" | "gap"; t: number };

/**
 * The route map drawn in characters on a canvas, over Natural Earth coastlines. Land density follows a relief
 * from the coast inward, Season 1's rail is violet, and a bright comet of characters flies Season 2 from Montréal
 * to San Francisco. `focus` spotlights one route and dims the rest.
 */
export function AsciiMap({ label, focus = null }: { label: string; focus?: MapFocus }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const focusRef = useRef<MapFocus>(focus);
  const redraw = useRef<() => void>(() => {});
  useEffect(() => {
    focusRef.current = focus;
    redraw.current();
  }, [focus]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;
    let cells: Cell[] = [];
    let cw = 0;
    let ch = 0;
    let scale = 1;
    let frame = 0;
    let visible = true;
    let last = 0;

    const build = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = w / W;
      cw = Math.max(6, Math.min(10, w / 110));
      ch = cw * 1.35;
      const cols = Math.floor(w / cw);
      const rows = Math.floor(h / ch);
      const grid: (Cell | null)[] = [];
      const land: boolean[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          land.push(isLand(((c + 0.5) * cw) / scale, ((r + 0.5) * ch) / scale));
        }
      }

      // Relief: how much land surrounds a cell, so coasts are sparse and the interior rises.
      const R = 4;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (!land[r * cols + c]) {
            grid.push(null);
            continue;
          }
          let n = 0;
          let total = 0;
          for (let dr = -R; dr <= R; dr++) {
            for (let dc = -R; dc <= R; dc++) {
              const rr = r + dr;
              const cc = c + dc;
              if (rr < 0 || cc < 0 || rr >= rows || cc >= cols) continue;
              total++;
              if (land[rr * cols + cc]) n++;
            }
          }
          const x = (c + 0.5) * cw;
          const y = (r + 0.5) * ch;
          // Light from the top left, a soft vignette toward the window edges.
          const light = 0.85 + 0.15 * (1 - (x / w + y / h) / 2);
          const ex = Math.abs(x / w - 0.5) * 2;
          const ey = Math.abs(y / h - 0.5) * 2;
          const fade = Math.max(0, 1 - Math.max(0, Math.hypot(ex * 0.85, ey) - 0.7) * 2.2);
          const grain = 0.82 + 0.18 * Math.sin(c * 0.37 + Math.cos(r * 0.29) * 2.1) * Math.cos(r * 0.23 - c * 0.11);
          grid.push({ x, y, d: (n / total) ** 1.6 * light * fade * grain, kind: "land", t: 0 });
        }
      }

      // Burn both routes into the grid, keeping how far along each cell sits.
      const mark = (at: (t: number) => number[], kind: "rail" | "flight") => {
        for (let t = 0; t <= 1; t += 0.002) {
          const [px, py] = at(t);
          const c = Math.floor((px * scale) / cw);
          const r = Math.floor((py * scale) / ch);
          if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
          const i = r * cols + c;
          const cur = grid[i];
          if (!cur || cur.kind === "land" || cur.kind === "gap") grid[i] = { x: (c + 0.5) * cw, y: (r + 0.5) * ch, d: 1, kind, t };
          // Clear the land just around the route so the line reads cleanly.
          for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            const j = (r + dr) * cols + (c + dc);
            if (r + dr >= 0 && r + dr < rows && c + dc >= 0 && c + dc < cols && grid[j]?.kind === "land") grid[j]!.kind = "gap";
          }
        }
      };
      mark(railAt, "rail");
      mark(flightAt, "flight");
      cells = grid.filter((g): g is Cell => g !== null);
    };

    const draw = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${cw * 1.15}px ${font}`;
      const head = still ? 0.5 : ((time / 1000) % FLIGHT_SECONDS) / FLIGHT_SECONDS;
      const f = focusRef.current;
      const landA = f ? 0.7 : 1;
      const railA = f === "flight" ? 0.25 : 1;
      const flightA = f === "rail" ? 0.2 : 1;
      const tick = Math.floor(time / 140);

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        if (cell.kind === "gap") continue;
        if (cell.kind === "land") {
          if (cell.d < 0.03) continue;
          // A few cells shimmer each tick by stepping one density level.
          const jitter = !still && (i * 7919 + tick * 104729) % 97 === 0 ? 1 : 0;
          const k = Math.min(LAND_TOP, Math.round(cell.d * (LAND_TOP - 1)) + 1 + jitter);
          ctx.fillStyle = `rgba(213,196,236,${(0.12 + cell.d * 0.36) * landA})`;
          ctx.fillText(RAMP[k], cell.x, cell.y);
        } else if (cell.kind === "rail") {
          ctx.fillStyle = `rgba(${f === "rail" ? "213,196,236" : "169,137,204"},${0.95 * railA})`;
          ctx.fillText(Math.round(cell.t * 40) % 2 ? "=" : "#", cell.x, cell.y);
        } else {
          const behind = head - cell.t;
          const glow = behind >= 0 && behind < 0.14 ? 1 - behind / 0.14 : 0;
          ctx.fillStyle = glow > 0.6 ? `rgba(255,255,255,${flightA})` : `rgba(233,222,250,${(0.72 + glow * 0.28) * flightA})`;
          ctx.fillText(glow > 0.85 ? "@" : glow > 0.45 ? "%" : glow > 0 ? "#" : "*", cell.x, cell.y);
        }
      }

      // City markers, San Francisco breathing.
      const pulse = still ? 1 : 0.8 + 0.2 * Math.sin(time / 380);
      const markers: [number[], string, number][] = [
        [home, "213,196,236", 1],
        [toronto, "169,137,204", f === "flight" ? 0.35 : 1],
        [sf, "246,242,251", f === "rail" ? 0.3 : pulse],
      ];
      ctx.font = `800 ${cw * 2}px ${font}`;
      for (const [[mx, my], rgb, a] of markers) {
        ctx.shadowColor = `rgba(${rgb},${0.8 * a})`;
        ctx.shadowBlur = 14 * a;
        ctx.fillStyle = `rgba(${rgb},${Math.max(a, 0.35)})`;
        ctx.fillText("@", mx * scale, my * scale);
      }
      ctx.shadowBlur = 0;
    };

    const loop = (time: number) => {
      frame = requestAnimationFrame(loop);
      if (!visible || time - last < 50) return;
      last = time;
      draw(time);
    };

    build();
    redraw.current = () => still && draw(0);
    if (still) draw(0);
    else frame = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      build();
      if (still) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} role="img" aria-label={label} className="block aspect-[1000/600] w-full" />;
}

