"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Plane } from "@/components/pixel/Plane";
import { CHAPTERS, LINKS, type ChapterId } from "@/content";

export function Nav() {
  const [active, setActive] = useState<ChapterId | null>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const route = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const showing = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) showing.add(entry.target.id);
          else showing.delete(entry.target.id);
        }
        setActive(CHAPTERS.findLast((c) => showing.has(c.id))?.id ?? null);
      },
      // a thin band across the middle of the viewport: the chapter under it is the one being read
      { rootMargin: "-50% 0px -49% 0px" },
    );
    for (const { id } of CHAPTERS) observer.observe(document.getElementById(id)!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const main = document.getElementById("main");
    const el = route.current;
    if (!main || !el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = main.getBoundingClientRect();
      const scrollable = Math.max(1, height - innerHeight);
      const progress = Math.min(1, Math.max(0, -top / scrollable));
      const room = el.clientWidth - (el.lastElementChild?.getBoundingClientRect().width ?? 0);
      // main's height is fractional, so the last pixel of scroll counts as the end
      const x = -top >= scrollable - 1 ? room : Math.round((progress * room) / 4) * 4;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--flown", String((x + 4) / Math.max(1, el.clientWidth)));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${active || open ? " solid" : ""}${open ? " open" : ""}`}>
      <a className="brand" href="#" onClick={() => setOpen(false)}>
        <Image src="/atlas-star-mark.png" width={40} height={28} alt="" priority />
        Project Atlas
      </a>
      <button
        ref={toggle}
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="nav-links" className="nav-links" aria-label="Sections">
        {CHAPTERS.map((chapter) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            style={{ "--field": chapter.field, "--ink": chapter.ink } as React.CSSProperties}
            aria-current={active === chapter.id ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {chapter.label}
          </a>
        ))}
      </nav>
      <a className="button" href={LINKS.donate} target="_blank" rel="noopener">
        Donate
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <div ref={route} className="nav-route" aria-hidden="true">
        <span className="nav-flown" />
        <Plane className="nav-plane" />
      </div>
    </header>
  );
}
