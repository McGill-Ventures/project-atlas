import Image from "next/image";
import Script from "next/script";
import { Nav } from "@/components/Nav";
import {
  BUDGET,
  BUILDERS,
  CHAPTERS,
  EVENTS,
  LINKS,
  SEASON_1_TALLY,
  SEASON_2_FACTS,
  TEAM,
  TIERS,
  WHY_STATS,
  type ChapterId,
} from "@/content";

const HALF = "(min-width: 1216px) 540px, (min-width: 826px) 50vw, 100vw";
const QUARTER = "(min-width: 1216px) 270px, (min-width: 826px) 25vw, 50vw";

function Chapter({ id, children }: { id: ChapterId; children: React.ReactNode }) {
  const { field, ink, title } = CHAPTERS.find((chapter) => chapter.id === id)!;
  return (
    <section id={id} className="chapter" style={{ "--field": field, "--ink": ink } as React.CSSProperties}>
      <div className="wrap">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Photo(props: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  sizes?: string;
  className?: string;
}) {
  const { alt, caption, className, sizes = HALF, ...image } = props;
  return (
    <figure className={className}>
      <Image {...image} alt={alt} sizes={sizes} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <h1 className="sr-only">Project Atlas</h1>

      {/* The hero. public/flight/flight.js draws on the canvas and builds everything inside #ui. */}
      <canvas id="world" role="img" aria-label="A block model of the Earth" />
      <div
        id="ui"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: '<p class="boot">Preparing the flight</p>' }}
      />
      <a href="#season2" className="cue">
        Scroll <span aria-hidden="true">↓</span>
      </a>
      <Script src="/flight/flight.js" strategy="afterInteractive" />

      <main id="main">
        <Chapter id="season2">
          <div className="split">
            <div>
              <p className="lead">
                Season 1 took Montreal builders to Toronto. Season 2 takes a cohort of fifteen to San Francisco, an
                international hub of startup talent, network, and capital.
              </p>
              <p>
                Quebec&apos;s most ambitious young founders, learning how to leverage international perspectives to
                build Canada&apos;s next unicorn.
              </p>
            </div>
            <ul className="facts">
              {SEASON_2_FACTS.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </Chapter>

        <Chapter id="why">
          <ul className="stats">
            {WHY_STATS.map((stat) => (
              <li key={stat.value}>
                <b>{stat.value}</b>
                <span>{stat.text}</span>
                <cite>{stat.source}</cite>
              </li>
            ))}
          </ul>
          <div className="split">
            <div>
              <p className="lead">
                Project Atlas is a community that connects Montreal&apos;s young builders to the broader Canadian and
                international innovation ecosystems.
              </p>
              <p>
                A name enriched by scale-up capital and networks, but a community that stays rooted in its origins.
                When we show up, we show up together and make Montreal&apos;s ambition undeniable.
              </p>
            </div>
            <Photo
              src="/photos/scarlet-pitch.jpg"
              width={1100}
              height={729}
              alt="A large group of students and founders posing together at Scarlet Pitch."
              caption="Scarlet Pitch, 2025"
            />
          </div>
        </Chapter>

        <Chapter id="season1">
          <p className="lead">Toronto Tech Week, May 2026. Thirty Montreal builders, moving together.</p>
          <ul className="tally">
            {SEASON_1_TALLY.map((item) => (
              <li key={item.text} className={item.big ? "big" : undefined}>
                <b>{item.value}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
          <Photo
            src="/photos/cohort-osler.jpg"
            width={2000}
            height={1333}
            alt="The Season 1 cohort at Osler"
            caption="Season 1 cohort at Osler"
            sizes="(min-width: 1216px) 1120px, 100vw"
          />
        </Chapter>

        <Chapter id="builders">
          <div className="tiles">
            {BUILDERS.map((builder) => (
              <article key={builder.name} className="tile">
                <h3>{builder.name}</h3>
                {builder.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </article>
            ))}
          </div>
        </Chapter>

        <Chapter id="events">
          <div className="split">
            <div>
              <p className="lines-head">
                <span>Event</span>
                <span>Attendees</span>
              </p>
              <ul className="lines">
                {EVENTS.map((event) => (
                  <li key={event.name}>
                    <span>{event.name}</span>
                    <b>{event.attendees}</b>
                  </li>
                ))}
              </ul>
            </div>
            <div className="wall">
              <Photo
                className="wide"
                src="/photos/startupfest.jpg"
                width={1100}
                height={654}
                alt="A crowd at an outdoor reception with the Montreal skyline behind them."
                caption="Startupfest, a partner event, Montreal"
              />
              <Photo
                src="/photos/symposium-poster.jpg"
                width={640}
                height={640}
                alt="Poster for the Symposium party at Empire Club, March 20th."
                caption="Symposium, Empire Club"
                sizes={QUARTER}
              />
              <Photo
                src="/photos/sips-poster.jpg"
                width={640}
                height={640}
                alt="Poster for Sips and Soundscapes at Café de Montréal, Saturday March 28."
                caption="Sips & Soundscapes, Café de Montréal"
                sizes={QUARTER}
              />
            </div>
          </div>
        </Chapter>

        <Chapter id="team">
          <div className="split">
            <ul className="people">
              {TEAM.map((person) => (
                <li key={person.name}>
                  {person.photo && <Image src={person.photo} width={320} height={320} alt="" sizes="88px" />}
                  <h3>{person.name}</h3>
                  <b>{person.role}</b>
                  <span>{person.bio}</span>
                </li>
              ))}
            </ul>
            <Photo
              src="/photos/north-star.jpg"
              width={2000}
              height={1333}
              alt="A fireside conversation on a large stage, with Fred Lalonde and Dax DaSilva on the screen behind."
              caption="North Star 2026, January 2026"
            />
          </div>
        </Chapter>

        <Chapter id="back">
          <div className="split">
            <div>
              <p className="lead">
                We are raising $50,000 to take fifteen builders, four organizers and one startup content creator in
                residence to San Francisco.
              </p>
              <a className="button big" href={LINKS.donate} target="_blank" rel="noopener">
                Donate to Project Atlas
              </a>
            </div>
            <ul className="lines money">
              {BUDGET.map((line) => (
                <li key={line.name}>
                  <span>
                    {line.name}
                    <small>{line.detail}</small>
                  </span>
                  <b>{line.amount}</b>
                </li>
              ))}
            </ul>
          </div>
          <div className="tickets">
            {TIERS.map((tier) => (
              <article key={tier.name}>
                <h3>{tier.name}</h3>
                <b>{tier.price}</b>
                <ul>
                  {tier.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="note">Each tier includes the ones before it. Tiers are starting points.</p>
          <p className="lead">
            Tell us how you&apos;d like to get involved and a member of our team will set up a call to discuss further.
          </p>
          <p>
            <a className="address" href={`mailto:${LINKS.email}`}>
              {LINKS.email}
            </a>
          </p>
        </Chapter>

        <Chapter id="contact">
          <p>
            <a className="address" href={`mailto:${LINKS.email}`}>
              {LINKS.email}
            </a>
          </p>
          <ul className="rows">
            {[
              ["LinkedIn", LINKS.linkedin],
              ["Instagram", LINKS.instagram],
              ["X", LINKS.x],
              ["Events on Luma", LINKS.luma],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="note">For Montreal, by McGill Ventures.</p>
          <p className="note">
            Map data from OpenStreetMap contributors (ODbL). Elevation from Terrain Tiles on AWS (Mapzen, USGS, NASA
            SRTM, ETOPO1). Earth imagery from NASA Blue Marble and Black Marble. Distances on this map are not to
            scale, on purpose.
          </p>
        </Chapter>
      </main>
    </>
  );
}
