import styles from "./DotField.module.css";

export function DotField({
  count,
  cols,
  cell = 6,
  gap = 2,
  tone = "ink",
  className,
}: {
  count: number;
  cols: number;
  cell?: number;
  gap?: number;
  tone?: "ink" | "shade" | "tint";
  className?: string;
}) {
  const rows = Math.ceil(count / cols);
  return (
    <div
      aria-hidden="true"
      data-reveal="dots"
      className={className ? `${styles.field} ${className}` : styles.field}
      style={
        {
          "--cols": cols,
          "--rows": rows,
          "--full": Math.floor(count / cols),
          "--rest": count % cols,
          "--cell": `${cell}px`,
          "--gap": `${gap}px`,
          "--k": cell / (cell + gap),
          "--dur": `${Math.min(520, rows * 20)}ms`,
        } as React.CSSProperties
      }
    >
      <div className={`${styles.dots} ${styles[tone]}`} />
    </div>
  );
}
