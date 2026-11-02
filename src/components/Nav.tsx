"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { LINKS, NAV } from "@/content";
import { Button } from "./Button";
import { SponsorButton } from "./SponsorButton";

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
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-lg">
      {/* Status bar: where the cycle stands, after Cansbridge. */}
      <Link
        href="/#season-2"
        className="group flex h-9 items-center justify-center gap-2 bg-gradient-to-r from-atlas-800 via-atlas-600 to-atlas-800 px-4 text-sm"
      >
        <span className="size-1.5 rounded-full animate-pulse bg-gold-300 shadow-[0_0_8px_2px_rgba(251,211,141,0.6)]" />
        <span>
          <span className="hidden sm:inline">Season 2 in San Francisco is forming now. </span>
          <span className="sm:hidden">Season 2 is forming now. </span>
          <span className="font-semibold underline-offset-4 group-hover:underline">See if you fit</span>
        </span>
        <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
      </Link>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          ))}
          <a
            href={LINKS.ventures}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-white"
          >
            McGill Ventures <ArrowUpRight className="size-3.5" />
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <SponsorButton href="/#support" className="hidden h-11 px-4 py-0 sm:inline-flex" />
          <SponsorButton href="/#support" iconOnly className="size-11 sm:hidden" />
          <Button href="/#season-2" className="h-11 px-4 py-0">
            I want in
          </Button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-lg border border-white/15 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-line px-4 pb-6 lg:hidden">
          {[...NAV, { label: "Sponsor or donate", href: "/#support" }].map((l) => (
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
