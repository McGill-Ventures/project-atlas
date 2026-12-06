import { Fragment } from "react";
import { Chapter } from "@/components/Chapter";
import { BlockMeter } from "@/components/pixel/BlockMeter";
import { CountUp } from "@/components/pixel/CountUp";
import { PixelPhoto } from "@/components/pixel/PixelPhoto";
import { EVENT_PHOTOS, EVENTS, EVENTS_LEAD, EVENTS_TOTAL } from "@/content";
import styles from "./Events.module.css";

const PER_BLOCK = 5;
const COLS = Math.max(...EVENTS.map((event) => Math.round(event.attendees / PER_BLOCK)));

export function Events() {
  const [first, second, ...posters] = EVENT_PHOTOS;
  return (
    <Chapter id="events">
      <p className="lead">{EVENTS_LEAD}</p>
      <div className={styles.grid}>
        <div className={`block ${styles.shadow}`}>
          <table className={`notch ${styles.board}`} style={{ "--cols": COLS } as React.CSSProperties}>
            <caption className="sr-only">Attendees per event</caption>
            <thead>
              <tr className="label">
                <th scope="col">Event</th>
                <th scope="col">
                  <span>Attendees</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {EVENTS.map((event) => {
                const blocks = Math.round(event.attendees / PER_BLOCK);
                return (
                  <Fragment key={event.name}>
                    <tr className={styles.event}>
                      <th scope="row" className={styles.name}>
                        {event.name}
                      </th>
                      <td className={styles.count}>
                        <CountUp value={String(event.attendees)} />
                      </td>
                    </tr>
                    <tr className={styles.barRow} aria-hidden="true">
                      <td colSpan={2}>
                        <BlockMeter
                          className={styles.bar}
                          total={blocks}
                          segments={[{ value: blocks, tone: "ink" }]}
                          cols={COLS}
                        />
                      </td>
                    </tr>
                  </Fragment>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" className="label">
                  Total, {EVENTS.length} events
                </th>
                <td className={styles.count}>
                  <CountUp value={String(EVENTS_TOTAL)} />
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className={styles.wall}>
          {[first, second].map((photo) => (
            <PixelPhoto
              key={photo.src}
              photo={photo}
              className={`${styles.photo} ${styles.wide}`}
              ratio="var(--ratio)"
              sizes="(min-width: 1216px) 536px, (min-width: 1000px) 44vw, (min-width: 680px) 46vw, 92vw"
            />
          ))}
          {posters.map((photo) => (
            <PixelPhoto
              key={photo.src}
              photo={photo}
              className={`${styles.photo} ${styles.poster}`}
              ratio="1 / 1"
              caption={false}
              sizes="(min-width: 1216px) 260px, (min-width: 1000px) 22vw, 46vw"
            />
          ))}
        </div>
      </div>
    </Chapter>
  );
}
