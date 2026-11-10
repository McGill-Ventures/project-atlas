import { Chapter } from "@/components/Chapter";
import { Plane } from "@/components/pixel/Plane";
import { SfMap } from "@/components/pixel/SfMap";
import { FLIGHT, SEASON_2_BODY, SEASON_2_LEAD } from "@/content";
import styles from "./Season2.module.css";

// Barcode runs in 4px units, alternating bar and gap, 28 units to fill the stub. Decorative.
const RUNS = [2, 1, 1, 1, 3, 1, 1, 2, 2, 1, 1, 1, 3, 1, 2, 1, 1, 1, 2];

export function Season2() {
  const { from, to, distance, fields } = FLIGHT;
  return (
    <Chapter id="season2">
      <div className={styles.body}>
        <div className={styles.copy}>
          <p className="lead">{SEASON_2_LEAD}</p>
          <p>{SEASON_2_BODY}</p>
          <a className={`button ${styles.cta}`} href="#back">
            Back Season 2
          </a>
        </div>

        <div className={styles.passBox}>
          <div className="block" style={{ "--d": "8px" } as React.CSSProperties}>
            <article
              className={`notch ${styles.pass}`}
              aria-label="Boarding pass"
              style={{ "--n": "6px" } as React.CSSProperties}
            >
              <div className={styles.main}>
                <p className={`label ${styles.band}`}>
                  <span>Boarding pass</span>
                  <span>Project Atlas</span>
                </p>
                <div className={styles.cities}>
                  <p className={styles.port}>
                    <b>{from.code}</b>
                    <span className="label">{from.city}</span>
                  </p>
                  <div className={styles.leg}>
                    <div className={styles.route} data-reveal="route">
                      <Plane className={styles.plane} />
                    </div>
                    <span className="label num">{distance}</span>
                  </div>
                  <p className={`${styles.port} ${styles.to}`}>
                    <b>{to.code}</b>
                    <span className="label">{to.city}</span>
                  </p>
                </div>
                <dl className={styles.fields}>
                  {fields.map(({ label, value }) => (
                    <div key={label}>
                      <dt className="label">{label}</dt>
                      <dd>{value.replace(/(\d) /g, "$1 ")}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <i className={styles.perf} aria-hidden="true" />
              <div className={styles.stub}>
                <p className={`label ${styles.band}`} aria-hidden="true">
                  <span>
                    {from.code} <Plane className={styles.mini} /> {to.code}
                  </span>
                </p>
                <p className={styles.season}>
                  <span className="label">Season</span> <b className="num">2</b>
                </p>
                <span className={styles.barcode} aria-hidden="true">
                  {RUNS.map((n, k) => (
                    <i key={k} style={{ width: n * 4 }} />
                  ))}
                </span>
              </div>
            </article>
          </div>
        </div>
      </div>

      <SfMap className={styles.map} />
    </Chapter>
  );
}
