import type { CSSProperties } from "react";
import Image from "next/image";
import { Chapter, keepWhole } from "@/components/Chapter";
import { pixelPath } from "@/components/pixel/pixelPath";
import { SocialIcon } from "@/components/pixel/SocialIcon";
import { TEAM, TEAM_LEAD } from "@/content";
import styles from "./Team.module.css";

const OUT = [".######", ".....##", "....#.#", "...#..#", "..#...#", ".#....#", "#......"];
// the wider shots zoom in on the face so all four heads sit at one scale in the octagon
const FRAME: Record<string, CSSProperties> = {
  "David Li": { scale: "1.35", transformOrigin: "46% 28%" },
  "Naureen Ahmed": { scale: "1.2", transformOrigin: "50% 42%" },
};

export function Team() {
  return (
    <Chapter id="team">
      <p className="lead">{TEAM_LEAD}</p>
      <ul className={styles.crew}>
        {TEAM.map((member) => (
          <li key={member.name} className={`block ${styles.cell}`}>
            <article className={styles.card}>
              <span className={`notch ${styles.face}`} aria-hidden="true" />
              <div className={styles.avatar}>
                <Image src={member.photo} alt="" width={96} height={96} sizes="96px" style={FRAME[member.name]} />
              </div>
              <h3>
                {member.name.split(" ")[0]}
                <br />
                {member.name.split(" ").slice(1).join(" ")}
              </h3>
              <p className="label">{member.role}</p>
              <p className={styles.bio}>{keepWhole(member.bio)}</p>
              <a className={styles.link} href={member.linkedin} target="_blank" rel="noopener">
                <SocialIcon name="linkedin" className={styles.icon} />
                <svg className={styles.arrow} viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
                  <path d={pixelPath(OUT)} fill="currentColor" />
                </svg>
                <span className="sr-only">{member.name} on LinkedIn (opens in a new tab)</span>
              </a>
            </article>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}
