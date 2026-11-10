import Image from "next/image";
import { Chapter } from "@/components/Chapter";
import { pixelPath } from "@/components/pixel/pixelPath";
import { SocialIcon, type SocialName } from "@/components/pixel/SocialIcon";
import { CREDITS, LINKS, SOCIALS } from "@/content";
import styles from "./Contact.module.css";

const OUT = [".######", ".....##", "....#.#", "...#..#", "..#...#", ".#....#", "#......"];
const UP = ["...#...", "..###..", ".#.#.#.", "#..#..#", "...#...", "...#...", "...#..."];
const [USER, DOMAIN] = LINKS.email.split("@");
const ICONS: Record<(typeof SOCIALS)[number]["label"], SocialName> = {
  LinkedIn: "linkedin",
  Instagram: "instagram",
  X: "x",
  "Events on Luma": "luma",
};

function Arrow({ rows, className }: { rows: string[]; className: string }) {
  return (
    <svg className={className} viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true" focusable="false">
      <path d={pixelPath(rows)} fill="currentColor" />
    </svg>
  );
}

export function Contact() {
  return (
    <Chapter id="contact">
      <div className={styles.root}>
        <p className="log-head rule-top label">
          <span>Email</span>
        </p>
        <a className={styles.email} href={`mailto:${LINKS.email}`}>
          {USER}
          <wbr />@{DOMAIN}
        </a>

        <p className="log-head section rule-top label">
          <span>Elsewhere</span>
        </p>
        <ul className={styles.socials}>
          {SOCIALS.map(({ label, href }) => (
            <li key={label}>
              <a className={`${styles.tile} block`} href={href} target="_blank" rel="noopener">
                <span className={`${styles.face} notch`}>
                  <SocialIcon name={ICONS[label]} className={styles.icon} />
                  <Arrow rows={OUT} className={styles.arrow} />
                  <span className={styles.name}>{label}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className={`${styles.bar} rule-top`}>
          <a className={styles.sign} href={LINKS.ventures} target="_blank" rel="noopener">
            <Image src="/atlas-star-mark.png" width={40} height={28} alt="" />
            <span>For Montreal, by McGill Ventures</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className={styles.up} href="#top">
            <span>
              Back to the globe
              <Arrow rows={UP} className={styles.upArrow} />
            </span>
          </a>
          <p className={`${styles.credits} note`}>{CREDITS}</p>
        </div>
      </div>
    </Chapter>
  );
}
