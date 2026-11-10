import styles from "./BlockMeter.module.css";

export type BlockTone = "ink" | "shade" | "tint" | "hollow";

export function BlockMeter({
  total,
  segments,
  cols,
  cell = 16,
  className,
}: {
  total: number;
  segments: { value: number; tone: BlockTone }[];
  cols?: number;
  cell?: number;
  className?: string;
}) {
  const tones = segments.flatMap(({ value, tone }) => Array<BlockTone>(value).fill(tone));
  const filled = tones.filter((tone) => tone !== "hollow").length;
  let i = 0;
  return (
    <div
      aria-hidden="true"
      data-reveal="blocks"
      className={[styles.meter, cols && styles.fixed, className].filter(Boolean).join(" ")}
      style={
        {
          "--cols": cols,
          "--cell": `${cell}px`,
          "--gap": `${Math.max(2, Math.round(cell / 4))}px`,
          "--step": `${Math.min(40, Math.round(560 / Math.max(1, filled)))}ms`,
        } as React.CSSProperties
      }
    >
      {Array.from({ length: total }, (_, n) => {
        const tone = tones[n] ?? "hollow";
        return tone === "hollow" ? (
          <i key={n} className={styles.hollow} />
        ) : (
          <i key={n} className={`${styles.on} ${styles[tone]}`} style={{ "--i": i++ } as React.CSSProperties} />
        );
      })}
    </div>
  );
}
