"use client";

import { useEffect, useRef } from "react";
import { W, flightAt, home, isLand, newYork, railAt, sf, toronto } from "@/lib/geo";

export type MapFocus = "rail" | "flight" | null;

// Lighter to denser, the way Graypass shades its artwork.
const RAMP = " .:-=+*#%@";
// Land stops at "#", so "@" stays reserved for cities and the plane.
const LAND_TOP = 7;
// One loop: the comet flies for FLIGHT_SECONDS, lands, and a gold ripple spreads from San Francisco.
const FLIGHT_SECONDS = 5.5;
const RIPPLE_SECONDS = 2.6;
const LOOP_SECONDS = FLIGHT_SECONDS + RIPPLE_SECONDS;
// The comet's tail drains into San Francisco after the head lands.
const TAIL = 0.14;

const LILAC = [213, 196, 236];
const GOLD = [251, 211, 141];
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",");

type Cell = { x: number; y: number; d: number; kind: "land" | "rail" | "flight" | "gap"; t: number };

/**
 * The route map drawn in characters on a canvas, over Natural Earth coastlines. Land density follows a relief
 * from the coast inward, Season 1's rail is violet, and a bright comet of characters flies Season 2 from Montréal
 * to San Francisco, landing in a ripple of gold. Each city carries a line-drawn landmark: Montréal's Grande roue,
 * the CN Tower and the Golden Gate. `focus` spotlights one route and dims the rest.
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
      // Clear the land behind each landmark so its lines read on their own.
      const pad = cw * 0.4;
      const { boxes } = landmarkGeometry(scale);
      for (const cell of cells) {
        const behind = boxes.some(([x0, y0, x1, y1]) => cell.x > x0 - pad && cell.x < x1 + pad && cell.y > y0 - pad && cell.y < y1 + pad);
        if (cell.kind === "land" && behind) cell.kind = "gap";
      }
    };

    const draw = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${cw * 1.15}px ${font}`;
      const loopT = (time / 1000) % LOOP_SECONDS;
      const head = still ? 1 + TAIL : loopT / FLIGHT_SECONDS;
      // 0 to 1 through the ripple after each landing. Reduced motion holds a quiet landed state.
      const ripple = still ? 0.35 : loopT > FLIGHT_SECONDS ? (loopT - FLIGHT_SECONDS) / RIPPLE_SECONDS : -1;
      const f = focusRef.current;
      const landA = f ? 0.7 : 1;
      const railA = f === "flight" ? 0.25 : 1;
      const flightA = f === "rail" ? 0.2 : 1;
      const tick = Math.floor(time / 140);
      const sx = sf[0] * scale;
      const sy = sf[1] * scale;
      // Only the land around the comet's head flickers, as if stirred by the plane passing over.
      const [hx, hy] = flightAt(Math.min(head, 1)).map((v) => v * scale);
      const stir = still || head > 1 ? 0 : cw * 5;

      // The ripple: a ring of gold characters spreading out from San Francisco over land and sea.
      const ringCells = new Map<string, [number, number, number]>();
      let reach = 0;
      let glow = 0;
      if (ripple >= 0) {
        const eased = 1 - (1 - ripple) ** 3;
        reach = (18 + eased * 300) * scale;
        glow = (1 - ripple) ** 1.4 * flightA;
        for (const [lag, strength] of [[0, 1], [cw * 1.6, 0.55], [cw * 3.4, 0.25]]) {
          const r = reach - lag;
          if (r <= cw) continue;
          for (let a = 0; a < Math.PI * 2; a += (cw * 0.7) / r) {
            const c = Math.floor((sx + Math.cos(a) * r) / cw);
            const rr = Math.floor((sy + Math.sin(a) * r * 0.82) / ch);
            const key = `${c},${rr}`;
            if (!ringCells.has(key)) ringCells.set(key, [(c + 0.5) * cw, (rr + 0.5) * ch, strength]);
          }
        }
      }

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        if (cell.kind === "gap") continue;
        if (cell.kind === "land") {
          if (cell.d < 0.03) continue;
          const near = stir > 0 ? Math.hypot(cell.x - hx, cell.y - hy) : Infinity;
          const jitter = near < stir && (i * 7919 + tick * 104729) % (near < stir / 2 ? 3 : 6) === 0 ? 1 : 0;
          if (ringCells.has(`${Math.floor(cell.x / cw)},${Math.floor(cell.y / ch)}`)) continue;
          // Inside the ripple the land warms to gold, most strongly near the wavefront.
          const dist = Math.hypot(cell.x - sx, (cell.y - sy) / 0.82);
          const warm = glow > 0 && dist < reach ? glow * (0.35 + 0.65 * (dist / reach) ** 2) : 0;
          const k = Math.min(LAND_TOP, Math.round(cell.d * (LAND_TOP - 1)) + 1 + jitter + (warm > 0.45 ? 1 : 0));
          ctx.fillStyle = `rgba(${mix(LILAC, GOLD, Math.min(1, warm * 1.4))},${(0.12 + cell.d * 0.36 + warm * 0.35) * landA})`;
          ctx.fillText(RAMP[k], cell.x, cell.y);
        } else if (cell.kind === "rail") {
          ctx.fillStyle = `rgba(${f === "rail" ? "213,196,236" : "169,137,204"},${0.95 * railA})`;
          ctx.fillText(Math.round(cell.t * 40) % 2 ? "=" : "#", cell.x, cell.y);
        } else {
          const behind = head - cell.t;
          const lit = behind >= 0 && behind < TAIL ? 1 - behind / TAIL : 0;
          ctx.fillStyle = lit > 0.6 ? `rgba(255,255,255,${flightA})` : `rgba(233,222,250,${(0.72 + lit * 0.28) * flightA})`;
          ctx.fillText(lit > 0.85 ? "@" : lit > 0.45 ? "%" : lit > 0 ? "#" : "*", cell.x, cell.y);
        }
      }

      // The wavefront itself, brightest at the leading ring.
      ctx.font = `600 ${cw * 1.15}px ${font}`;
      for (const [x, y, strength] of ringCells.values()) {
        const a = glow * strength;
        if (a < 0.03) continue;
        ctx.fillStyle = `rgba(${mix(GOLD, [255, 244, 222], strength * 0.5)},${Math.min(1, a * 1.1)})`;
        ctx.fillText(strength > 0.9 ? "*" : strength > 0.5 ? "+" : ".", x, y);
      }

      drawLandmarks(ctx, time, still, scale, { landA, railA, flightA, glow: Math.max(glow, still ? 0.6 : 0) });

      // City markers, San Francisco breathing and flashing gold as the ripple starts.
      const pulse = still ? 1 : 0.8 + 0.2 * Math.sin(time / 380);
      const markers: [number[], string, number, number][] = [
        [home, "213,196,236", 1, 2],
        [toronto, "169,137,204", f === "flight" ? 0.35 : 1, 2],
        [sf, mix([246, 242, 251], GOLD, Math.min(1, glow * 1.6)), f === "rail" ? 0.3 : Math.max(pulse, glow), 2],
      ];
      for (const [[mx, my], rgb, a, size] of markers) {
        ctx.font = `800 ${cw * size}px ${font}`;
        ctx.shadowColor = `rgba(${rgb},${0.8 * a})`;
        ctx.shadowBlur = 14 * a;
        ctx.fillStyle = `rgba(${rgb},${Math.max(a, 0.35)})`;
        ctx.fillText("@", mx * scale, my * scale);
      }
      ctx.shadowBlur = 0;

      // New York is on the map but not a season stop: a hollow ring, unlike any land character.
      ctx.strokeStyle = `rgba(213,196,236,${f ? 0.35 : 0.85})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(newYork[0] * scale, newYork[1] * scale, Math.max(3, cw * 0.38), 0, Math.PI * 2);
      ctx.stroke();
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


type Fade = { landA: number; railA: number; flightA: number; glow: number };

/** Where each landmark sits, in canvas pixels. Shared by the drawing and by the grid, which clears room for it. */
function landmarkGeometry(scale: number) {
  // Landmarks keep a legible size on phones, where the map itself shrinks.
  const k = Math.min(1.1, Math.max(0.62, scale));
  const kb = Math.min(1.1, Math.max(0.5, scale)) * 1.2;
  const wheelGround = home[1] * scale - 13 * k;
  const wheel = { x: home[0] * scale, ground: wheelGround, R: 15 * k, hubY: wheelGround - 20 * k };
  const towerBase = toronto[1] * scale + 8 * k;
  const tower = { x: toronto[0] * scale - 19 * k, base: towerBase, pod: towerBase - 36 * k };
  const deck = sf[1] * scale + kb;
  const east = sf[0] * scale - 13 * kb;
  const bridge = { deck, east, west: east - 54 * kb, top: deck - 22 * kb, towers: [east - 12 * kb, east - 42 * kb] };
  const boxes = [
    [wheel.x - wheel.R - 3 * k, wheel.hubY - wheel.R - 3 * k, wheel.x + wheel.R + 3 * k, wheel.ground + 2 * k],
    [tower.x - 7 * k, tower.pod - 30 * k, tower.x + 7 * k, tower.base + 2 * k],
    [bridge.west - 2, bridge.top - 3, bridge.east + 2, deck + 6 * kb],
  ];
  return { k, kb, wheel, tower, bridge, boxes };
}

/**
 * Line drawings sitting just above each city: the Grande roue turning over Montréal, the CN Tower with its
 * beacon over Toronto, and the Golden Gate west of San Francisco, which warms to gold with the ripple.
 */
function drawLandmarks(ctx: CanvasRenderingContext2D, time: number, still: boolean, scale: number, fade: Fade) {
  const g = landmarkGeometry(scale);
  const { k } = g;
  const stroke = (rgb: string, a: number) => {
    ctx.strokeStyle = `rgba(${rgb},${a})`;
    ctx.fillStyle = `rgba(${rgb},${a})`;
  };
  ctx.lineWidth = 1.2;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  const line = (pts: number[][]) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  };

  // Montréal: the Grande roue in the Old Port, turning slowly.
  {
    const { x, ground, R } = g.wheel;
    const hub = [x, g.wheel.hubY];
    stroke("213,196,236", 0.85 * fade.landA);
    ctx.beginPath();
    ctx.arc(hub[0], hub[1], R, 0, Math.PI * 2);
    ctx.stroke();
    const turn = still ? 0 : time / 4000;
    ctx.save();
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 12; i++) {
      const a = turn + (i * Math.PI) / 6;
      line([hub, [hub[0] + Math.cos(a) * R, hub[1] + Math.sin(a) * R]]);
    }
    ctx.restore();
    for (let i = 0; i < 12; i++) {
      const a = turn + (i * Math.PI) / 6;
      ctx.beginPath();
      ctx.arc(hub[0] + Math.cos(a) * R, hub[1] + Math.sin(a) * R + 1.6 * k, 1.3 * k, 0, Math.PI * 2);
      ctx.fill();
    }
    line([[x - 8 * k, ground], hub, [x + 8 * k, ground]]);
    line([[x - 12 * k, ground], [x + 12 * k, ground]]);
  }

  // Toronto: the CN Tower, its beacon blinking. It stands west of the city, clear of the rail line.
  {
    const { x, base } = g.tower;
    stroke("169,137,204", fade.railA < 1 ? 0.35 : 0.9);
    const pod = g.tower.pod;
    line([[x - 3.4 * k, base], [x - 1.2 * k, pod + 3 * k], [x - 1 * k, pod - 9 * k], [x - 0.6 * k, pod - 12 * k]]);
    line([[x + 3.4 * k, base], [x + 1.2 * k, pod + 3 * k], [x + 1 * k, pod - 9 * k], [x + 0.6 * k, pod - 12 * k]]);
    ctx.beginPath();
    ctx.ellipse(x, pod, 5.5 * k, 2.6 * k, 0, 0, Math.PI * 2);
    ctx.stroke();
    line([[x - 1.6 * k, pod - 12 * k], [x + 1.6 * k, pod - 12 * k]]);
    line([[x, pod - 12 * k], [x, pod - 27 * k]]);
    line([[x - 6 * k, base], [x + 6 * k, base]]);
    const blink = still ? 0.8 : (time % 1600) < 200 ? 1 : 0.25;
    ctx.fillStyle = `rgba(255,255,255,${blink * fade.landA})`;
    ctx.beginPath();
    ctx.arc(x, pod - 27 * k, 1.4 * k, 0, Math.PI * 2);
    ctx.fill();
  }

  // San Francisco: the Golden Gate over the strait, west of the city. Gold while the ripple runs.
  {
    const k = g.kb;
    const { deck, east, top, towers } = g.bridge;
    const ends = [east, g.bridge.west];
    const rgb = mix([233, 222, 250], GOLD, Math.min(1, fade.glow * 1.5));
    const a = (fade.railA < 1 ? 0.4 : 0.9) * (fade.flightA < 1 ? 0.3 : 1);
    if (fade.glow > 0.05) {
      ctx.shadowColor = `rgba(251,211,141,${fade.glow * 0.7})`;
      ctx.shadowBlur = 10 * fade.glow;
    }
    stroke(rgb, a);
    line([[ends[1], deck], [ends[0], deck]]);
    for (const tx of towers) {
      line([[tx - 1.4 * k, deck + 5 * k], [tx - 1.4 * k, top]]);
      line([[tx + 1.4 * k, deck + 5 * k], [tx + 1.4 * k, top]]);
      for (const y of [top + 1, top + 7 * k, top + 13 * k]) line([[tx - 1.4 * k, y], [tx + 1.4 * k, y]]);
    }
    // Main span: a cable sagging almost to the deck, hung with suspenders.
    const [t1, t2] = [towers[1], towers[0]];
    const sag = deck - 3 * k;
    const ctrl = 2 * sag - top;
    const cableAt = (u: number) => (1 - u) ** 2 * top + 2 * u * (1 - u) * ctrl + u ** 2 * top;
    ctx.beginPath();
    ctx.moveTo(t1, top);
    ctx.quadraticCurveTo((t1 + t2) / 2, ctrl, t2, top);
    ctx.stroke();
    ctx.save();
    ctx.lineWidth = 0.6;
    for (let u = 0.1; u < 0.95; u += 0.1) line([[t1 + (t2 - t1) * u, cableAt(u)], [t1 + (t2 - t1) * u, deck]]);
    ctx.restore();
    // Side spans down to the shore.
    ctx.beginPath();
    ctx.moveTo(t1, top);
    ctx.quadraticCurveTo(t1 - 6 * k, deck - 4 * k, ends[1], deck);
    ctx.moveTo(t2, top);
    ctx.quadraticCurveTo(t2 + 6 * k, deck - 4 * k, ends[0], deck);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
}
