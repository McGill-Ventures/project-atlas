import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LINKS, NAV } from "@/content";
import { Logo } from "./Nav";

const SOCIALS = [
  { label: "Instagram", href: LINKS.instagram },
  { label: "LinkedIn", href: LINKS.linkedin },
  { label: "X", href: LINKS.x },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
            A cohort, a hacker house and a fund for Canada&apos;s most ambitious student founders. A McGill Ventures
            project.
          </p>
          <a
            href={`mailto:${LINKS.email}`}
            className="mt-4 inline-block text-sm text-atlas-300 underline-offset-4 hover:underline"
          >
            {LINKS.email}
          </a>
        </div>
        <nav className="flex flex-col gap-2.5 text-sm text-white/65">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col gap-2.5 text-sm text-white/65">
          {[...SOCIALS, { label: "McGill Ventures", href: LINKS.ventures }].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              {s.label} <ArrowUpRight className="size-3.5" />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} McGill Ventures. Montreal builds different.
      </div>
    </footer>
  );
}
