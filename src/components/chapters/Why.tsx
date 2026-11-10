import { Chapter } from "@/components/Chapter";
import { BlockMeter } from "@/components/pixel/BlockMeter";
import { CountUp } from "@/components/pixel/CountUp";
import { DotField } from "@/components/pixel/DotField";
import { PixelPhoto } from "@/components/pixel/PixelPhoto";
import { WHY_BODY, WHY_LEAD, WHY_PHOTO, WHY_STATS } from "@/content";
import styles from "./Why.module.css";

type Compare = (typeof WHY_STATS)[number]["compare"];

const CELL = 20;
const DOT_COLS = 62;
// The smaller dot field is packed into a block of this many columns at the same pitch, so the gap reads as area.
const SMALL_COLS = 6;

function Chart({ compare: { kind, a, b } }: { compare: Compare }) {
  if (kind === "share") {
    return (
      <>
        <BlockMeter total={20} cols={20} cell={CELL} segments={[{ value: Math.round(a.value / 5), tone: "ink" }]} />
        <ul className={styles.legend}>
          <li>
            <i className={styles.ink} aria-hidden="true" />
            {a.label}
          </li>
          <li>
            <i className={styles.hollow} aria-hidden="true" />
            {b.label}
          </li>
        </ul>
      </>
    );
  }
  const cols = Math.max(a.value, b.value);
  return (
    <>
      {[a, b].map(({ label, value }) => (
        <div key={label} className={styles.series}>
          <p className={styles.name}>{label}</p>
          {kind === "bars" ? (
            <BlockMeter total={value} cols={cols} cell={CELL - 1} segments={[{ value, tone: "ink" }]} />
          ) : value < cols ? (
            <div className={styles.small} style={{ "--of": SMALL_COLS / DOT_COLS } as React.CSSProperties}>
              <DotField count={value} cols={SMALL_COLS} />
            </div>
          ) : (
            <DotField count={value} cols={DOT_COLS} />
          )}
        </div>
      ))}
    </>
  );
}

export function Why() {
  return (
    <Chapter id="why">
      <div className={styles.stats}>
        {WHY_STATS.map(({ value, text, source, compare }) => (
          <div key={value} className={styles.row}>
            <div className={styles.fact}>
              <p className={styles.value}>
                <CountUp value={value} />
              </p>
              <p className={styles.text}>{text}</p>
              <p className={styles.source}>
                <span className="label">Source</span> {source}
              </p>
            </div>
            <div className={styles.chart} aria-hidden="true">
              <Chart compare={compare} />
            </div>
          </div>
        ))}
      </div>

      <div className={`split ${styles.story}`}>
        <div className={styles.copy}>
          <p className="lead">{WHY_LEAD}</p>
          <p>{WHY_BODY}</p>
        </div>
        <PixelPhoto
          photo={WHY_PHOTO}
          ratio="auto"
          position="50% 62%"
          sizes="(min-width: 1216px) 528px, (min-width: 800px) 46vw, 100vw"
          className={styles.photo}
        />
      </div>
    </Chapter>
  );
}
