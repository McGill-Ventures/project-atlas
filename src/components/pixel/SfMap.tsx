import { SF_PLACES } from "@/content";
import { PlaceIcon } from "./PlaceIcon";
import styles from "./SfMap.module.css";

// public/maps/sf.png and sf-small.png: generated from OpenStreetMap data by an author-time script, do not hand-edit.
const W = 372;
const H = 357;
// The raster spans 0.173 degrees of longitude from 122.5205 W and starts at 37.8355 N, with square pixels at 37.77 N
const PX = (0.173 * Math.cos((37.77 * Math.PI) / 180)) / W;

// Tiles stand above their spot, except where they would cover a neighbour: then the leader runs east or west.
const SIDE: Record<string, "left" | "right"> = {
  "Ferry Building": "right",
  Anthropic: "left",
  "Hayes Valley": "left",
  "Y Combinator": "right",
};

const PINS = SF_PLACES.map((place, i) => {
  const x = Math.floor(((place.lon + 122.5205) / 0.173) * W);
  const y = Math.floor((37.8355 - place.lat) / PX);
  return { ...place, side: SIDE[place.name] ?? "up", style: { "--i": i, "--x": x, "--y": y } as React.CSSProperties };
});

export function SfMap({ className }: { className?: string }) {
  return (
    <figure className={[styles.map, className].filter(Boolean).join(" ")} data-reveal="pins">
      <div className="block" style={{ "--d": "8px" } as React.CSSProperties}>
        <div className={`notch ${styles.plate}`} style={{ "--n": "6px" } as React.CSSProperties}>
          <div className={`notch ${styles.chart}`} style={{ "--n": "6px" } as React.CSSProperties} aria-hidden="true">
            <div className={styles.canvas}>
              <picture>
                <source media="(max-width: 371.98px)" srcSet="/maps/sf-small.png" width={W / 2} height={179} />
                <img src="/maps/sf.png" width={W} height={H} alt="" loading="lazy" decoding="async" />
              </picture>
              <span className={`label ${styles.bay}`}>
                San Francisco
                <br />
                Bay
              </span>
              {PINS.map(({ name, side, style }, i) => (
                <span key={name} className={styles.pin} data-p={i} data-side={side} style={style}>
                  <PlaceIcon name={name} className={styles.tile} />
                </span>
              ))}
            </div>
            <span className={`label ${styles.sea}`}>
              Pacific
              <br />
              Ocean
            </span>
            <span className={`label ${styles.north}`}>N</span>
          </div>
        </div>
      </div>
      <figcaption className={`block ${styles.legend}`} style={{ "--d": "8px" } as React.CSSProperties}>
        <div className={`notch ${styles.plate} ${styles.keyPlate}`} style={{ "--n": "6px" } as React.CSSProperties}>
          <div className={`notch ${styles.key}`} style={{ "--n": "6px" } as React.CSSProperties}>
            <p className={`label ${styles.head}`}>The places</p>
            <ul className={styles.list}>
              {PINS.map(({ name, note }, i) => (
                <li key={name} data-p={i} style={{ "--i": i } as React.CSSProperties}>
                  <PlaceIcon name={name} className={styles.icon} />
                  <span className={styles.name}>{name}</span>
                  <span className={`label ${styles.note}`}>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
