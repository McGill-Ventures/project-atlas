import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * One button system. The icon comes from where the button goes, so it always tells the truth:
 * → stays on the site, ↗ leaves it (new tab or email app), ♥ means giving.
 */
const VARIANT = {
  // Lit Atlas violet: a top highlight, a hairline rim and a soft glow that grows on hover.
  primary:
    "bg-[linear-gradient(180deg,var(--color-atlas-500),var(--color-atlas-600))] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_1px_rgba(169,137,204,0.45),0_12px_32px_-12px_rgba(126,78,191,0.95)] hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_0_1px_rgba(213,196,236,0.7),0_18px_40px_-12px_rgba(145,104,199,1)]",
  secondary:
    "border border-white/15 bg-white/[0.06] text-atlas-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md hover:border-white/25 hover:bg-white/[0.1]",
  // Giving: the same lit violet, with a gold rim and a gold heart. Gold is reserved for giving.
  giving:
    "bg-[linear-gradient(180deg,var(--color-atlas-500),var(--color-atlas-600))] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_0_1px_rgba(251,211,141,0.5),0_12px_32px_-12px_rgba(126,78,191,0.95)] hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_0_0_1px_rgba(251,211,141,0.85),0_18px_40px_-12px_rgba(145,104,199,1)]",
  inverse: "bg-ink text-white hover:bg-atlas-900",
  link: "text-atlas-100/80 hover:text-white",
};

// The small square that holds the arrow, filling in on hover.
const CHIP = {
  primary: "bg-white/15 group-hover:bg-white group-hover:text-atlas-700",
  secondary: "bg-white/10 group-hover:bg-white group-hover:text-ink",
  inverse: "bg-white/10 group-hover:bg-white group-hover:text-ink",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANT;
  size?: "md" | "sm";
  /** Stretch to the container's width. */
  full?: boolean;
  /** Show only the icon, keeping the label for screen readers. */
  iconOnly?: boolean;
  /** A light that travels around the border, for the one call to action a page leads with. */
  beam?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", size = "md", full, iconOnly, beam, className }: Props) {
  const leaves = /^(https?:|mailto:)/.test(href);
  const Arrow = leaves ? ArrowUpRight : ArrowRight;
  const giving = variant === "giving";
  const link = variant === "link";

  const cls = cn(
    "group inline-flex shrink-0 items-center rounded-[10px] font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-atlas-300",
    VARIANT[variant],
    beam && "btn-beam",
    link
      ? cn("gap-2 text-[0.95rem]", size === "md" ? "h-11" : "h-10")
      : cn(size === "md" ? "h-11 text-[0.95rem]" : "h-10 text-sm", iconOnly ? (size === "md" ? "w-11" : "w-10") : giving ? "gap-2 px-5" : "gap-3 pr-2 pl-5"),
    iconOnly ? "justify-center" : full ? (giving ? "w-full justify-center" : "w-full justify-between") : "justify-center",
    className,
  );

  const arrowMotion = leaves ? "group-hover:translate-x-px group-hover:-translate-y-px" : "group-hover:translate-x-0.5";
  const content = (
    <>
      {giving && <Heart aria-hidden className="heartbeat size-4 shrink-0 fill-gold-300 text-gold-300 drop-shadow-[0_0_6px_rgba(251,211,141,0.7)]" />}
      {iconOnly ? <span className="sr-only">{children}</span> : children}
      {!giving && !iconOnly &&
        (link ? (
          <Arrow aria-hidden className={cn("size-4 transition-transform duration-300", arrowMotion)} />
        ) : (
          <span aria-hidden className={cn("grid size-7 place-items-center rounded-md transition-colors duration-300", CHIP[variant as keyof typeof CHIP])}>
            <Arrow className={cn("size-3.5 transition-transform duration-300", arrowMotion)} />
          </span>
        ))}
    </>
  );

  if (leaves) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
        {content}
        {newTab && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
