"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Plane } from "@/components/pixel/Plane";
import { CHAPTERS, LINKS, type ChapterId } from "@/content";

// the plane's drawn width in px, the route positions its centre so a reversal turns in place and flies straight back
const PLANE = 22;

export function Nav() {
  const [active, setActive] = useState<ChapterId | null>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const route = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = header.current!;
    const el = route.current!;
    const sections = CHAPTERS.map(({ id }) => document.getElementById(id)!);
    const markers = [...el.querySelectorAll<HTMLElement>(".nav-stop")];
    // [scrollY, plane centre] pairs: the top of the page, each chapter top at the reading line, the bottom of the page
    let stops: [number, number][] = [];
    let frame = 0;
    let idle = 0;
    let lastX = -1;
    let dir = 1;
    let ref = NaN;
    let maxX = 0;
    const update = () => {
      frame = 0;
      const y = scrollY;
      let k = 0;
      while (k < stops.length - 2 && stops[k + 1][0] <= y + 1) k++;
      const [y0, x0] = stops[k];
      const [y1, x1] = stops[k + 1];
      const t = Math.min(1, Math.max(0, (y - y0) / Math.max(1, y1 - y0)));
      const target = x0 + t * (x1 - x0);
      if (Number.isNaN(ref)) ref = target;
      if (Math.abs(target - ref) >= 1) {
        const next = target > ref ? 1 : -1;
        ref = target;
        if (next !== dir) el.dataset.dir = (dir = next) > 0 ? "right" : "left";
      }
      const x = Math.min(Math.max(0, Math.round((target - PLANE / 2) / 4) * 4), maxX);
      const centre = x + PLANE / 2;
      setActive(k > 0 ? CHAPTERS[k - 1].id : null);
      el.style.setProperty("--show", String(Math.min(4, Math.floor(y / 10)) / 4));
      if (x === lastX) return;
      lastX = x;
      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--flown", String(centre / Math.max(1, el.clientWidth)));
      markers.forEach((marker, i) => marker.toggleAttribute("data-passed", centre >= stops[i + 1][1] - 2));
      el.toggleAttribute("data-moving", true);
      clearTimeout(idle);
      idle = window.setTimeout(() => el.removeAttribute("data-moving"), 160);
    };
    const measure = () => {
      const box = el.getBoundingClientRect();
      const room = box.width - PLANE;
      maxX = Math.floor(room / 4) * 4;
      const line = nav.getBoundingClientRect().bottom;
      const end = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const links = [...nav.querySelectorAll<HTMLElement>(".nav-links a")];
      // narrow: no link to sit under, so the hero takes an eighth of the route and the chapters share the rest
      const narrow = !!toggle.current?.offsetWidth;
      stops = [[0, PLANE / 2]];
      sections.forEach((section, i) => {
        const r = links[i].getBoundingClientRect();
        const x = narrow ? PLANE / 2 + (room / 8) * (1 + (7 * i) / 8) : r.left + r.width / 2 - box.left;
        stops.push([Math.min(end, section.getBoundingClientRect().top + scrollY - line), x]);
        markers[i].style.setProperty("--m", `${Math.round((x - 2) / 4) * 4}px`);
      });
      stops.push([end, box.width - PLANE / 2]);
      lastX = -1;
      ref = NaN;
      update();
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };
    const resized = new ResizeObserver(measure);
    resized.observe(nav);
    resized.observe(document.getElementById("main")!);
    document.fonts.ready.then(measure);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      resized.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", measure);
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
    <header ref={header} className={`nav${active || open ? " solid" : ""}${open ? " open" : ""}`}>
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
        {CHAPTERS.map(({ id }) => (
          <span key={id} className="nav-stop" />
        ))}
        <Plane className="nav-plane" />
      </div>
    </header>
  );
}
