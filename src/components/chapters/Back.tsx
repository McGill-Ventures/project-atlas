import { Chapter } from "@/components/Chapter";
import { BlockMeter, type BlockTone } from "@/components/pixel/BlockMeter";
import { BACK_CLOSE, BACK_LEAD, BUDGET, GOAL, LINKS, TIERS, TIERS_FREE } from "@/content";
import styles from "./Back.module.css";

const TONES: BlockTone[] = ["ink", "tint", "shade", "hollow"];

const sponsorMail = (tier: string) =>
  `mailto:${LINKS.email}?subject=${encodeURIComponent(`Season 2 sponsorship: ${tier}`)}`;

export function Back() {
  return (
    <Chapter id="back">
      <div className={styles.back}>
        <div className={`split ${styles.top}`}>
          <div className={styles.intro}>
            <p className="log-head rule-top label">
              <span>Goal</span>
            </p>
            <p className="lead">{BACK_LEAD}</p>
            <a className={`${styles.donate} button big`} href={LINKS.donate} target="_blank" rel="noopener">
              Donate now
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className={`${styles.companies} note`}>
              Giving as a company? <a className="nowrap" href="#tiers">
                See the tiers
              </a>
            </p>
          </div>

          <div className={styles.budget}>
            <p className="log-head rule-top label">
              <span>Budget</span>
            </p>
            <BlockMeter
              className={styles.meter}
              total={GOAL.thousands}
              cols={20}
              segments={BUDGET.map(({ thousands }, n) => ({ value: thousands, tone: TONES[n] }))}
            />
            <table className={styles.legend}>
              <caption className="sr-only">Season 2 budget</caption>
              <tbody>
                {BUDGET.map(({ name, detail, amount }, n) => (
                  <tr key={name}>
                    <td aria-hidden="true">
                      <i className={`${styles.swatch} ${styles[TONES[n]]}`} />
                    </td>
                    <th scope="row">
                      <b>{name}</b>
                      <span>{detail}</span>
                    </th>
                    <td className="num">{amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p id="tiers" className="log-head section rule-top label">
          <span>Sponsorship tiers</span>
        </p>
        <ul className={styles.tiers}>
          {TIERS.map(({ name, price, perks, badge }, n) => (
            <li
              key={name}
              className={badge && styles.featured}
              data-reveal="rise"
              style={{ "--i": n } as React.CSSProperties}
            >
              <div className={styles.ticket}>
                <div className={`${styles.paper} notch`}>
                  <div className={styles.stub}>
                    {badge && <p className={`${styles.badge} label`}>{badge}</p>}
                    <h3>{name}</h3>
                    <p className={`${styles.price} num`}>{price}</p>
                  </div>
                  <i className={styles.perf} aria-hidden="true" />
                  <ul className={styles.perks}>
                    {n > 0 && <li className={styles.plus}>Everything in {TIERS[n - 1].name}, plus</li>}
                    {perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <a className={`${styles.cta} button`} href={sponsorMail(name)}>
                    Choose this tier
                    <span className="sr-only">: {name}</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className={`${styles.after} note`}>
          Tiers are starting points, tailored for funds, startups and industry partners. {TIERS_FREE}
        </p>

        <div className={`${styles.close} rule-top`}>
          <p>{BACK_CLOSE}</p>
          <a href="#contact">Get in touch</a>
        </div>
      </div>
    </Chapter>
  );
}
