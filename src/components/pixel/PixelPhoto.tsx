"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content";
import styles from "./PixelPhoto.module.css";

const CELLS = [10, 20, 40, 80];
const STEP_MS = 130;
const WAIT_MS = 1200;
const KEYWORDS: Record<string, number> = { left: 0, top: 0, center: 0.5, right: 1, bottom: 1 };

const fraction = (token: string) => KEYWORDS[token] ?? (token.endsWith("%") ? parseFloat(token) / 100 : 0.5);

// The part of the image that object-fit: cover shows in a w x h box.
function crop(image: HTMLImageElement, w: number, h: number, position: string) {
  const { naturalWidth: nw, naturalHeight: nh } = image;
  const scale = Math.max(w / nw, h / nh);
  const [sw, sh] = [w / scale, h / scale];
  let [x = "50%", y = "50%"] = position.split(/\s+/);
  if (x === "top" || x === "bottom") [x, y] = [y, x];
  return [(nw - sw) * fraction(x), (nh - sh) * fraction(y), sw, sh] as const;
}

export function PixelPhoto({
  photo,
  sizes,
  ratio,
  position = "50% 50%",
  className,
  caption = true,
}: {
  photo: Photo;
  sizes: string;
  ratio?: string;
  position?: string;
  className?: string;
  caption?: boolean;
}) {
  const figure = useRef<HTMLElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [phase, setPhase] = useState<"hold" | "done">();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }
    // hydrated after the pre-hydration hold ran out: the sharp image is already on screen, so never hide it again
    const box = figure.current!.getBoundingClientRect();
    if (box.top < innerHeight && box.bottom > 0 && !img.current!.getAnimations().length) {
      setPhase("done");
      return;
    }
    setPhase("hold");
    const timers: number[] = [];
    let started = false;
    let cancelled = false;
    const done = () => {
      started = true;
      setPhase("done");
    };
    const draw = (cols: number) => {
      try {
        const box = canvas.current!;
        const image = img.current!;
        const { clientWidth: w, clientHeight: h } = box;
        box.width = cols;
        box.height = Math.max(1, Math.round((cols * h) / w));
        const context = box.getContext("2d")!;
        context.imageSmoothingQuality = "high";
        context.drawImage(image, ...crop(image, w, h, position), 0, 0, box.width, box.height);
      } catch {
        done();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timers.push(
          window.setTimeout(() => {
            if (!started) done();
          }, WAIT_MS),
        );
        img.current!.decode().then(() => {
          if (started || cancelled) return;
          started = true;
          CELLS.forEach((cols, i) => timers.push(window.setTimeout(() => draw(cols), i * STEP_MS)));
          timers.push(window.setTimeout(done, CELLS.length * STEP_MS));
        }, () => cancelled || done());
      },
      { threshold: 0.2 },
    );
    observer.observe(figure.current!);
    return () => {
      cancelled = true;
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [position]);

  const frame = ratio ? (
    <Image
      ref={img}
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      style={{ objectFit: "cover", objectPosition: position }}
    />
  ) : (
    <Image
      ref={img}
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
    />
  );

  return (
    <figure
      ref={figure}
      className={[styles.figure, caption && styles.captioned, className].filter(Boolean).join(" ")}
      data-px={phase}
    >
      <div className="block">
        <div
          className={`notch ${styles.frame}`}
          style={ratio ? ({ "--px-ratio": ratio } as React.CSSProperties) : undefined}
        >
          {frame}
          {phase === "hold" && <canvas ref={canvas} className={styles.mosaic} aria-hidden="true" />}
        </div>
      </div>
      {caption && (
        <figcaption className={styles.tag}>
          <span className="label">{photo.caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
