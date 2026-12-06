import { Chapter, keepWhole } from "@/components/Chapter";
import { PixelPhoto } from "@/components/pixel/PixelPhoto";
import { BUILDERS, BUILDERS_LEAD } from "@/content";
import styles from "./Builders.module.css";

type Builder = (typeof BUILDERS)[number];

const [FRANK, DYLAN] = BUILDERS;

// A pixel quotation mark: two blocks, each with a tail.
const QUOTE = "M0 0h4v4h-2v2h-2zM6 0h4v4h-2v2h-2z";

function Name({ builder }: { builder: Builder }) {
  return (
    <>
      <h3>{keepWhole(builder.name)}</h3>
      <p className={`label ${styles.role}`}>{builder.role}</p>
    </>
  );
}

function Outcomes({ builder }: { builder: Builder }) {
  return (
    <ul className={styles.outcomes}>
      {builder.outcomes.map((outcome) => (
        <li key={outcome}>{outcome}</li>
      ))}
    </ul>
  );
}

function Body({ builder, className = "" }: { builder: Builder; className?: string }) {
  return (
    <div className={`${styles.body} ${className}`}>
      {builder.paragraphs.map((paragraph) => (
        <p key={paragraph}>{keepWhole(paragraph)}</p>
      ))}
    </div>
  );
}

export function Builders() {
  const { press, more = [] } = FRANK;
  return (
    <Chapter id="builders">
      <p className="lead">{BUILDERS_LEAD}</p>
      <div className={styles.entries}>
        <div data-reveal="rise">
          <article className={`notch ${styles.card} ${styles.frank}`}>
            <PixelPhoto
              photo={FRANK.photo!}
              ratio="4 / 3"
              caption={false}
              className={styles.media}
              sizes="(min-width: 1216px) 440px, (min-width: 840px) 38vw, 100vw"
            />
            <div className={styles.more}>
              {more.map((photo) => (
                <PixelPhoto
                  key={photo.src}
                  photo={photo}
                  ratio="var(--thumb)"
                  position="50% 35%"
                  caption={false}
                  className={styles.thumb}
                  sizes="(min-width: 1216px) 220px, (min-width: 840px) 19vw, 46vw"
                />
              ))}
            </div>
            <div className={styles.details}>
              <Name builder={FRANK} />
              <Outcomes builder={FRANK} />
              <Body builder={FRANK} />
            </div>
            <a className={styles.press} href={press!.url} target="_blank" rel="noopener">
              <span className={`label ${styles.dateline}`}>
                {press!.outlet}
                <span className={styles.dot}> · </span>
                <span className="nowrap">{press!.date}</span>
              </span>
              <span className={styles.headline}>
                {press!.title}
                {" "}
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </article>
        </div>
        <div data-reveal="rise" style={{ "--i": 1 } as React.CSSProperties}>
          <article className={`notch ${styles.card} ${styles.dylan}`}>
            <div className={`notch ${styles.quote}`}>
              <svg className={styles.mark} viewBox="0 0 10 6" shapeRendering="crispEdges" aria-hidden="true">
                <path d={QUOTE} fill="currentColor" />
              </svg>
              <blockquote>
                <p>Unlikely.</p>
              </blockquote>
              <div className={`${styles.details} ${styles.by}`}>
                <Name builder={DYLAN} />
                <p className={styles.ask}>Asked whether he could have reached these leaders without Atlas</p>
              </div>
            </div>
            <Outcomes builder={DYLAN} />
            <Body builder={DYLAN} className={styles.aside} />
          </article>
        </div>
      </div>
    </Chapter>
  );
}
