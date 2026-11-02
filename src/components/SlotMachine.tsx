import { cn } from "@/lib/utils";

/**
 * A one-line slot reel that rolls through cities and lands on the last one. Pure CSS: it runs without
 * JavaScript, holds the final city afterwards, and lands instantly when reduced motion is on.
 */
export function SlotMachine({ cities, className }: { cities: string[]; className?: string }) {
  const landing = cities[cities.length - 1];
  return (
    <span className={cn("relative inline-flex h-[1.2em] overflow-hidden align-baseline", className)}>
      <span className="sr-only">{landing}</span>
      <span aria-hidden className="slot-reel flex flex-col" style={{ "--slot-steps": cities.length - 1 } as React.CSSProperties}>
        {cities.map((c, i) => (
          <span key={`${c}-${i}`} className="block h-[1.2em] leading-[1.2em] whitespace-nowrap">
            {c}
          </span>
        ))}
      </span>
    </span>
  );
}
