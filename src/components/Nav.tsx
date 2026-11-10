"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS, LINKS, type ChapterId } from "@/content";

export function Nav() {
  const [active, setActive] = useState<ChapterId | null>(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const showing = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) showing.add(entry.target.id);
          else showing.delete(entry.target.id);
        }
        setActive(CHAPTERS.find((c) => showing.has(c.id))?.id ?? null);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    for (const { id } of CHAPTERS) observer.observe(document.getElementById(id)!);
    return () => observer.disconnect();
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
      </a>
    </header>
  );
}
