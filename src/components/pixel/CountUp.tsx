"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CountUp.module.css";

const NUMBER = /\d[\d,]*(?:\.\d+)?/;
const STEPS = 14;
const STEP_MS = 50;

export function CountUp({ value, className }: { value: string; className?: string }) {
  const root = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<string | null>(null);

  useEffect(() => {
    const match = value.match(NUMBER);
    if (!match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const head = value.slice(0, match.index);
    const tail = value.slice(match.index! + match[0].length);
    const target = Number(match[0].replaceAll(",", ""));
    const digits = match[0].split(".")[1]?.length ?? 0;
    const format = (n: number) =>
      head +
      n.toLocaleString("en-US", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
        useGrouping: match[0].includes(","),
      }) +
      tail;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return setShown(format(0));
        observer.disconnect();
        let step = 0;
        const tick = () => {
          step += 1;
          setShown(step >= STEPS ? null : format((target * step) / STEPS));
          if (step < STEPS) timer = window.setTimeout(tick, STEP_MS);
        };
        tick();
      },
      { threshold: 0.5 },
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [value]);

  return (
    <span ref={root} className={className ? `${styles.count} ${className}` : styles.count}>
      <span className={shown === null ? undefined : styles.ghost}>{value}</span>
      {shown !== null && <span aria-hidden="true">{shown}</span>}
    </span>
  );
}
