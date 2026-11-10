import { Chapter } from "@/components/Chapter";
import { BlockMeter, type BlockTone } from "@/components/pixel/BlockMeter";
import { BACK_CLOSE, BACK_LEAD, BUDGET, GOAL, LINKS, TIERS } from "@/content";
import styles from "./Back.module.css";

const TONES: BlockTone[] = ["ink", "tint", "shade"];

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
              <span className="num">{GOAL.amount}</span>
            </p>
            <p className="lead">{BACK_LEAD}</p>
            <a className={`${styles.donate} button big`} href={LINKS.donate} target="_blank" rel="noopener">
              Donate now
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className={`${styles.companies} note`}>
              Giving as a company? <a className="nowrap" href="#tiers">
                See the sponsorship tiers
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
              cols={25}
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
              <tfoot>
                <tr>
                  <td aria-hidden="true" />
                  <th scope="row">
                    <b>Total</b>
                  </th>
                  <td className="num">{GOAL.amount}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <p id="tiers" className="log-head section rule-top label">
          <span>Companies: pick a tier</span>
        </p>
        <ul className={styles.tiers}>
          {TIERS.map(({ name, price, perks }, n) => (
            <li key={name} data-reveal="rise" style={{ "--i": n } as React.CSSProperties}>
              <div className={styles.ticket}>
                <div className={`${styles.paper} notch`}>
                  <div className={styles.stub}>
                    <h3>{name}</h3>
                    <p className={`${styles.price} num`}>{price}</p>
                  </div>
                  <i className={styles.perf} aria-hidden="true" />
                  <ul className={styles.perks}>
                    {perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <a className={`${styles.cta} button`} href={sponsorMail(name)}>
                    {name === "Community" ? "Become a Community sponsor" : `Become a ${name}`}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className={`${styles.after} note`}>Each tier includes the ones before it. Tiers are starting points.</p>

        <div className={`${styles.close} rule-top`}>
          <p>{BACK_CLOSE}</p>
          <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
        </div>
      </div>
    </Chapter>
  );
}
