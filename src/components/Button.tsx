import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const VARIANT = {
  solid: "bg-white text-ink hover:bg-atlas-100",
  ghost: "border border-white/25 text-white hover:border-white hover:bg-white/5",
  purple: "bg-atlas-500 text-white hover:bg-atlas-400",
  dark: "bg-ink text-white hover:bg-atlas-800",
  // The one warm, glowing button on the site, kept for giving and sponsoring.
  sponsor:
    "sponsor-sheen bg-gradient-to-r from-gold-400 via-gold-200 to-gold-400 text-ink shadow-[0_8px_28px_-10px_rgba(245,185,113,0.75)] hover:shadow-[0_10px_40px_-8px_rgba(245,185,113,0.95)]",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANT;
  className?: string;
};

export function Button({ href, children, variant = "solid", className }: Props) {
  const external = /^(https?:|mailto:)/.test(href);
  const cls = cn(
    "group inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[0.95rem] font-semibold transition-[color,background-color,border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-atlas-300",
    VARIANT[variant],
    className,
  );
  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
