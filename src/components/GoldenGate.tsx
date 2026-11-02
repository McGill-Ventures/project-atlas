import { cn } from "@/lib/utils";

const DECK = 250;
const TOWERS = [420, 1020];
const TOP = 40;

// Quadratic cable with its control point centred on x, so x is linear in t.
function cable(x0: number, y0: number, x1: number, y1: number, cy: number) {
  const at = (x: number) => {
    const t = (x - x0) / (x1 - x0);
    return (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t ** 2 * y1;
  };
  return { d: `M${x0} ${y0} Q${(x0 + x1) / 2} ${cy} ${x1} ${y1}`, at, x0, x1 };
}

const CABLES = [
  cable(-40, 205, TOWERS[0], TOP, 210),
  cable(TOWERS[0], TOP, TOWERS[1], TOP, 390),
  cable(TOWERS[1], TOP, 1480, 205, 210),
];

function Tower({ x }: { x: number }) {
  const legs = [x - 24, x + 14];
  return (
    <g fill="url(#gg-tower)">
      {legs.map((lx) => (
        <rect key={lx} x={lx} y={TOP - 8} width={10} height={DECK - TOP + 70} />
      ))}
      {[TOP + 4, 92, 150, 205].map((y) => (
        <rect key={y} x={x - 24} y={y} width={48} height={y === TOP + 4 ? 10 : 7} />
      ))}
    </g>
  );
}

/** Golden Gate line art in Atlas purple, with fog drifting through it. */
export function GoldenGate({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none relative w-full", className)}>
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" className="block h-full w-full">
        <defs>
          <linearGradient id="gg-tower" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d5c4ec" />
            <stop offset="0.6" stopColor="#7e4ebf" />
            <stop offset="1" stopColor="#3a1f5e" />
          </linearGradient>
          <linearGradient id="gg-cable" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7e4ebf" stopOpacity="0" />
            <stop offset="0.2" stopColor="#a989cc" />
            <stop offset="0.8" stopColor="#a989cc" />
            <stop offset="1" stopColor="#7e4ebf" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gg-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#07050b" stopOpacity="0" />
            <stop offset="0.35" stopColor="#07050b" />
          </linearGradient>
        </defs>

        <rect x="0" y={DECK + 8} width="1440" height="80" fill="url(#gg-water)" />

        <g stroke="url(#gg-cable)" fill="none">
          {CABLES.map((c) => (
            <path key={c.d} d={c.d} strokeWidth="2.5" />
          ))}
          {CABLES.flatMap((c) => {
            const lines = [];
            for (let x = Math.ceil(c.x0 / 18) * 18; x < c.x1; x += 18) {
              const y = c.at(x);
              if (y < DECK - 4 && Math.abs(x - TOWERS[0]) > 28 && Math.abs(x - TOWERS[1]) > 28) {
                lines.push(<line key={`${c.x0}-${x}`} x1={x} y1={y} x2={x} y2={DECK} strokeWidth="0.8" strokeOpacity="0.55" />);
              }
            }
            return lines;
          })}
          <line x1="-40" y1={DECK} x2="1480" y2={DECK} strokeWidth="3" />
          <line x1="-40" y1={DECK + 8} x2="1480" y2={DECK + 8} strokeWidth="1.5" strokeOpacity="0.6" />
        </g>

        {TOWERS.map((x) => (
          <Tower key={x} x={x} />
        ))}

        {/* Reflections on the bay */}
        <g stroke="#a989cc" strokeOpacity="0.25" strokeLinecap="round">
          {TOWERS.flatMap((x) =>
            [0, 1, 2, 3].map((i) => (
              <line key={`${x}-${i}`} x1={x - 30 + i * 6} y1={DECK + 22 + i * 12} x2={x + 30 - i * 6} y2={DECK + 22 + i * 12} strokeWidth={3 - i * 0.6} />
            )),
          )}
        </g>
      </svg>
      <div className="fog-drift absolute inset-x-0 bottom-[8%] h-[45%]" />
    </div>
  );
}
