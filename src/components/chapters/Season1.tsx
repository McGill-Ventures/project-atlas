import { Chapter } from "@/components/Chapter";
import { CountUp } from "@/components/pixel/CountUp";
import { Landmark, landmarkCols, landmarkRows } from "@/components/pixel/Landmark";
import { PixelPhoto } from "@/components/pixel/PixelPhoto";
import { SEASON_1_LEAD, SEASON_1_PHOTOS, SEASON_1_TALLY, SEASON_1_TRIP } from "@/content";
import styles from "./Season1.module.css";

const [LEAD_PHOTO, ...STRIP] = SEASON_1_PHOTOS;

export function Season1() {
  return (
    <Chapter id="season1">
      <p className="lead">{SEASON_1_LEAD}</p>

      <ol
        className={styles.trip}
        data-reveal="route"
        style={{ "--tw": landmarkCols("cnTower"), "--th": landmarkRows("cnTower") } as React.CSSProperties}
      >
        {SEASON_1_TRIP.map((stop, i) => (
          <li key={stop.date} className={styles.stop} style={{ "--i": i } as React.CSSProperties}>
            <span className={styles.marker} aria-hidden="true" />
            <p className={`${styles.date} label`}>{stop.date}</p>
            <p className={styles.what}>{stop.text}</p>
            {i === 1 && <Landmark id="cnTower" className={styles.tower} />}
          </li>
        ))}
      </ol>

      <div className={styles.bento}>
        <PixelPhoto
          photo={LEAD_PHOTO}
          ratio="3 / 2"
          className={styles.photo}
          sizes="(min-width: 1216px) 740px, (min-width: 940px) 62vw, 100vw"
        />
        <ul className={styles.tally}>
          {SEASON_1_TALLY.map((item, i) => (
            <li
              key={item.text}
              className={`block ${styles.cell} ${item.big ? styles.big : ""}`}
              data-reveal="rise"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className={`notch ${styles.face}`}>
                <CountUp value={item.value} className={`${styles.value} num`} />
                <span className={styles.text}>{item.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.strip}>
        {STRIP.map((photo, i) => (
          <PixelPhoto
            key={photo.src}
            photo={photo}
            ratio="3 / 2"
            className={styles.shot}
            sizes={`(min-width: 1216px) 360px, (min-width: 940px) 31vw, ${i ? "(min-width: 600px) 50vw, " : ""}100vw`}
          />
        ))}
      </div>
    </Chapter>
  );
}
