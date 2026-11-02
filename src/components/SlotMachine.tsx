import { cn } from "@/lib/utils";

/**
 * A one-line slot reel that rolls through cities and lands on the last one. Pure CSS: it runs without
 * JavaScript, holds the final city afterwards, and lands instantly when reduced motion is on.
 */
export function SlotMachine({
  cities,
  className,
  landingClassName,
}: {
  cities: string[];
  className?: string;
  /** Extra styling for the city the reel lands on. */
  landingClassName?: string;
}) {
  const landing = cities[cities.length - 1];
  return (
    <span className={cn("relative inline-flex h-[1.2em] align-baseline [clip-path:inset(0.15em_-0.5em_-0.11em)]", className)}>
      <span className="sr-only">{landing}</span>
      <span aria-hidden className="slot-reel -mt-[0.2em] flex flex-col" style={{ "--slot-steps": cities.length - 1 } as React.CSSProperties}>
        {cities.map((c, i) => (
          <span key={`${c}-${i}`} className={cn("block h-[1.6em] leading-[1.6em] whitespace-nowrap", i === cities.length - 1 && landingClassName)}>
            {c}
          </span>
        ))}
      </span>
    </span>
  );
}
