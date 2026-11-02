import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LINKS, NAV } from "@/content";

const COLUMNS = [
  { title: "Explore", links: NAV.map((l) => ({ ...l, external: false })) },
  {
    title: "Follow",
    links: [
      { label: "Instagram", href: LINKS.instagram, external: true },
      { label: "LinkedIn", href: LINKS.linkedin, external: true },
      { label: "X", href: LINKS.x, external: true },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: LINKS.email, href: `mailto:${LINKS.email}`, external: false },
      { label: "Sponsor or donate", href: "/#support", external: false },
      { label: "McGill Ventures", href: LINKS.ventures, external: true },
    ],
  },
];

/** After Graypass: a giant lockup, then link columns under hairlines. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="container-x pt-20 pb-10">
        <Link href="/" aria-label="Project Atlas home" className="flex w-fit items-center gap-4 sm:gap-6">
          <Image src="/atlas-star.png" alt="" width={140} height={140} className="size-[clamp(3.5rem,8vw,7rem)] drop-shadow-[0_0_24px_rgba(126,78,191,0.5)]" />
          <span className="wordmark text-gradient text-[clamp(4.5rem,12vw,10rem)] leading-[0.85]">Atlas</span>
        </Link>
        <p className="mt-6 max-w-md text-subtle">
          A cohort, a hacker house and a fund for Canada&apos;s most ambitious student founders. A{" "}
          <span className="accent-sweep">McGill Ventures</span> project.
        </p>

        <div className="mt-16 grid gap-10 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="border-t border-line pt-5">
              <p className="mb-3 text-sm font-semibold text-atlas-100">{col.title}</p>
              <ul className="text-sm text-muted">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-1.5 hover:text-white">
                        {l.label} <ArrowUpRight className="size-3.5" />
                      </a>
                    ) : (
                      <Link href={l.href} className="inline-block py-1.5 hover:text-white">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-16 border-t border-line pt-6 text-xs text-subtle">
          © {new Date().getFullYear()} McGill Ventures. Montreal builds different.
        </p>
      </div>
    </footer>
  );
}
