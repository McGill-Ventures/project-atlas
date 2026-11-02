import { Bus, Plane } from "lucide-react";
import type { Ticket as TicketData } from "@/content";
import { cn } from "@/lib/utils";

/**
 * A season as a travel ticket: coloured stub, route, perforation, details.
 * Lays itself out from its own width (container queries), so it fits a full row or a narrow column.
 */
export function Ticket({ ticket, className }: { ticket: TicketData; className?: string }) {
  const Icon = ticket.mode === "bus" ? Bus : Plane;
  const landed = ticket.status === "Landed";
  return (
    <div className={cn("@container", className)}>
      <div className="grid overflow-hidden rounded-card border border-line bg-ink/65 backdrop-blur-xl @3xl:grid-cols-[auto_1fr_auto_auto]">
        <div
          className={cn(
            "flex items-center justify-between gap-4 px-6 py-4 @3xl:flex-col @3xl:items-start @3xl:justify-center @3xl:px-8",
            landed ? "bg-white/[0.06]" : "bg-gradient-to-br from-atlas-500 to-fuchsia-600",
          )}
        >
          <p className="font-display text-2xl leading-none whitespace-nowrap @3xl:text-3xl">{ticket.season}</p>
          <p className={cn("flex items-center gap-1.5 text-sm font-semibold", landed ? "text-subtle" : "text-white/85")}>
            <span className={cn("size-1.5 rounded-full", landed ? "bg-white/40" : "animate-pulse bg-white")} />
            {ticket.status}
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 px-6 py-6 @lg:gap-6 @3xl:px-10">
          <City code={ticket.from.code} city={ticket.from.city} />
          <div className="flex w-full max-w-60 min-w-16 items-center gap-2 text-atlas-300">
            <span className="h-px flex-1 border-t border-dashed border-atlas-300/50" />
            <Icon className="size-5 shrink-0" aria-label={ticket.mode === "bus" ? "by bus" : "by plane"} />
            <span className="h-px flex-1 border-t border-dashed border-atlas-300/50" />
          </div>
          <City code={ticket.to.code} city={ticket.to.city} accent={!landed} align="right" />
        </div>

        {/* Perforation, with notches cut out where it meets the edges. */}
        <div aria-hidden className="relative mx-6 border-t border-dashed border-line @3xl:mx-0 @3xl:my-5 @3xl:border-t-0 @3xl:border-l">
          <span className="absolute top-1/2 -left-9 size-6 -translate-y-1/2 rounded-full bg-ink @3xl:-top-8 @3xl:left-1/2 @3xl:-translate-x-1/2 @3xl:translate-y-0" />
          <span className="absolute top-1/2 -right-9 size-6 -translate-y-1/2 rounded-full bg-ink @3xl:top-auto @3xl:-bottom-8 @3xl:left-1/2 @3xl:-translate-x-1/2 @3xl:translate-y-0" />
        </div>

        <dl className="grid grid-cols-3 gap-4 px-6 py-5 @3xl:grid-cols-[auto_auto] @3xl:gap-x-6 @3xl:gap-y-2 @3xl:px-8 @3xl:py-6">
          {ticket.details.map((d) => (
            <div key={d.label} className="contents">
              <dt className="text-sm text-subtle @max-3xl:sr-only @3xl:self-center">{d.label}</dt>
              <dd className="font-display text-base leading-tight @3xl:text-right">
                <span className="block text-xs font-normal text-subtle @3xl:hidden">{d.label}</span>
                {d.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function City({ code, city, accent, align }: { code: string; city: string; accent?: boolean; align?: "right" }) {
  return (
    <div className={cn("shrink-0", align === "right" && "text-right")}>
      <p className={cn("font-display text-4xl leading-none @lg:text-5xl", accent && "text-gradient")}>{code}</p>
      <p className="mt-1.5 text-sm text-muted">{city}</p>
    </div>
  );
}
