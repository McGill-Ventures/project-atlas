import Image from "next/image";
import { Chapter, keepWhole } from "@/components/Chapter";
import { TEAM } from "@/content";
import styles from "./Team.module.css";

export function Team() {
  return (
    <Chapter id="team">
      <ul className={styles.crew}>
        {TEAM.map((member) => (
          <li key={member.name} className={`block ${styles.cell}`}>
            <article className={`notch ${styles.card}`}>
              <div className={styles.avatar}>
                {member.photo ? (
                  <Image src={member.photo} alt="" width={176} height={176} sizes="96px" />
                ) : (
                  <span aria-hidden="true">
                    {member.name
                      .split(" ")
                      .map((word) => word[0])
                      .join("")}
                  </span>
                )}
              </div>
              <h3>
                {member.name.split(" ")[0]}
                <br />
                {member.name.split(" ").slice(1).join(" ")}
              </h3>
              <p className="label">{member.role}</p>
              <p className={styles.bio}>{keepWhole(member.bio)}</p>
            </article>
          </li>
        ))}
      </ul>
    </Chapter>
  );
}
