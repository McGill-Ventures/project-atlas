"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LINKS, NAV } from "@/content";
import { Button } from "./Button";
import { cn } from "@/lib/utils";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Project Atlas home">
      <span className="grid size-9 place-items-center rounded-full bg-gradient-to-r from-atlas-300 to-atlas-500 p-[1.5px]">
        <span className="grid size-full place-items-center rounded-full bg-ink">
          <Image src="/atlas-star.png" alt="" width={22} height={22} />
        </span>
      </span>
      <span className="wordmark text-[1.7rem] leading-none">Atlas</span>
    </Link>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  // Transparent over the hero, solid once the page scrolls.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  // Escape closes the menu and hands focus back to its button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const solid = scrolled || open;
  return (
    <header
      // Tabbing out of the header closes the menu.
      onBlur={(e) => open && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b",
        // The open menu is solid at once. Only the scroll change fades.
        open
          ? "border-line bg-ink"
          : cn(
              "transition-[background-color,border-color,backdrop-filter] duration-500",
              solid ? "border-line bg-ink/85 backdrop-blur-lg" : "border-transparent bg-transparent",
            ),
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className="py-2.5 transition-colors hover:text-white aria-[current=page]:text-white"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={LINKS.ventures}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 py-2.5 transition-colors hover:text-white"
          >
            McGill Ventures <ArrowUpRight className="size-3.5" />
          </a>
        </nav>
        <div className="flex items-center gap-2 justify-self-end">
          <Button href="/#support" variant="giving" className="max-sm:hidden">
            Support
          </Button>
          <Button href="/#support" variant="giving" iconOnly className="sm:hidden">
            Support Atlas
          </Button>
          <button
            type="button"
            ref={toggle}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-[10px] border border-white/15 bg-white/[0.06] lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line px-4 pb-6 lg:hidden">
          {[...NAV, { label: "Support Atlas", href: "/#support" }].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3.5 text-lg"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={LINKS.ventures}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 py-3.5 text-lg text-atlas-300"
          >
            McGill Ventures <ArrowUpRight className="size-4" />
          </a>
        </nav>
      )}
    </header>
  );
}
