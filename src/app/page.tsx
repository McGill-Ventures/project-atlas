import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ShieldCheck, TrainFront } from "lucide-react";
import { Button } from "@/components/Button";
import { SponsorButton } from "@/components/SponsorButton";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { StoryCard } from "@/components/StoryCard";
import { RouteMap } from "@/components/RouteMap";
import { SlotMachine } from "@/components/SlotMachine";
import { Marquee, Reveal, SplitText, Starfield } from "@/components/motion";
import {
  FIRMS,
  GIFTS,
  LINKS,
  OUTCOMES,
  PILLARS,
  QUOTE,
  SEASON_1,
  SEASON_2,
  SPONSOR_TIERS,
  SPONSORS,
  STORIES,
  TRUST,
  WHY_SF,
} from "@/content";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* Promise, then proof from Season 1, then the Season 2 offer, then the ask. */}
        <Hero />
        <Route />
        <Why />
        <Season1 />
        <Quote />
        <Stories />
        <WhySF />
        <Season2 />
        <Partners />
        <Support />
        <Ventures />
        <Closing />
      </main>
      <Footer />
    </>
  );
}

function Eyebrow({ children, light, className }: { children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn("mb-5 flex items-center gap-2.5 text-sm font-semibold", light ? "text-atlas-600" : "text-atlas-300", className)}>
      <span className={cn("h-px w-6", light ? "bg-atlas-600" : "bg-atlas-300")} />
      {children}
    </p>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-25">
      {/* Golden Gate photo: shifted right on desktop so the tower clears the copy, graded toward Atlas purple. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 lg:right-auto lg:w-[140%]">
          <Image
            src="/photos/golden-gate.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 140vw, 100vw"
            className="object-cover object-[37%_70%] lg:object-[0%_30%]"
          />
        </div>
        <div className="absolute inset-0 bg-atlas-800 opacity-45 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/55 to-ink/10 lg:bg-gradient-to-r lg:from-ink lg:via-ink/80 lg:to-ink/0" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />
      </div>
      <Starfield count={140} comets={false} className="-z-10 [mask-image:linear-gradient(to_bottom,#000_25%,transparent_55%)]" />

      <div className="container-x flex w-full flex-1 flex-col justify-center py-14">
        <div className="max-w-2xl">
          <h1>
            <span className="sr-only">Project Atlas: </span>
            {/* Logo lockup: the Atlas star beside the wordmark. */}
            <Reveal trigger="load" variant="blur" as="span" className="flex items-center gap-3 sm:gap-5">
              <Image
                src="/atlas-star.png"
                alt=""
                width={160}
                height={160}
                priority
                className="float-slow size-[clamp(4rem,9vw,7.5rem)] drop-shadow-[0_0_28px_rgba(126,78,191,0.65)]"
              />
              <span className="wordmark text-gradient text-[clamp(5rem,12vw,9.5rem)] leading-[0.85]">Atlas</span>
            </Reveal>
            <Reveal
              trigger="load"
              delay={250}
              as="span"
              className="font-display mt-7 block text-[clamp(1.75rem,3.2vw,2.9rem)] leading-[1.1] font-medium text-balance text-atlas-200"
            >
              Where{" "}
              <span className="whitespace-nowrap">
                <MapleLeaf className="-mt-[0.15em] mr-[0.12em] inline size-[0.78em] text-gold-400" />
                <strong className="hero-strong">Canada&apos;s boldest</strong>
              </span>{" "}
              <strong className="hero-strong">student founders</strong> go to build, together.
            </Reveal>
          </h1>
          <Reveal trigger="load" delay={600} as="p" className="lede mt-6 max-w-xl text-atlas-100/80">
            Each season, 15 student founders from across Canada live, build and meet investors together. Made in
            Montréal by <Em underline>McGill Ventures</Em>.
          </Reveal>
          <Reveal trigger="load" delay={700} as="p" className="font-display mt-8 flex items-baseline gap-3 text-[clamp(1.5rem,2.6vw,2.25rem)]">
            <span className="text-base font-normal text-atlas-200/70 sm:text-lg">Next stop</span>
            <SlotMachine
              className="text-gold-200 drop-shadow-[0_0_18px_rgba(245,185,113,0.35)]"
              cities={["Toronto", "New York", "London", "Tokyo", "Berlin", "Singapore", "Paris", "Seoul", "Austin", "San Francisco"]}
            />
          </Reveal>
          <Reveal trigger="load" delay={800} className="mt-9 flex flex-wrap gap-3">
            <Button href="#season-2">
              See if you fit <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Button>
            <Button href="/stories" variant="ghost">
              Where alumni ended up
            </Button>
          </Reveal>
        </div>
      </div>

      <a href="#route" className="container-x group flex w-full items-center gap-2 pb-8 text-sm text-atlas-200/70 transition-colors hover:text-atlas-100">
        <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
        See the route
      </a>
    </section>
  );
}

/** A simplified maple leaf, in gold so it sits in the palette instead of adding flag red. */
function MapleLeaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        fill="currentColor"
        d="M12 2 L13.6 5.2 L15.6 4.2 L15 8.4 L17.6 6.2 L18.2 8 L21 7.4 L20 10.4 L21.6 11.2 L17.2 14.8 L17.8 16.4 L12.7 15.8 L12.7 21 L11.3 21 L11.3 15.8 L6.2 16.4 L6.8 14.8 L2.4 11.2 L4 10.4 L3 7.4 L5.8 8 L6.4 6.2 L9 8.4 L8.4 4.2 L10.4 5.2 Z"
      />
    </svg>
  );
}

function Route() {
  return (
    <section id="route" className="section-y container-x">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div>
          <Eyebrow>The route</Eyebrow>
          <h2 className="heading-2">
            <SplitText text="From Montréal to the world, one city at a time." accent={["world"]} />
          </h2>
        </div>
        <p className="lede text-muted lg:pb-2">
          Season 1 took the train to Toronto. Season 2 flies to San Francisco. Every season starts in Montréal, brings
          founders from across Canada, and comes home with a bigger network.
        </p>
      </div>
      <Reveal className="mt-12">
        <RouteMap />
      </Reveal>
    </section>
  );
}

function Em({ children, light, underline }: { children: React.ReactNode; light?: boolean; underline?: boolean }) {
  return (
    <span
      className={cn(
        light ? "accent-sweep-light" : "accent-sweep",
        underline && "underline decoration-atlas-300/40 decoration-1 underline-offset-[5px]",
      )}
    >
      {children}
    </span>
  );
}

function Why() {
  return (
    <section id="why" className="section-y container-x">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div>
          <Eyebrow>Why Atlas</Eyebrow>
          <h2 className="heading-2">
            <SplitText text="More than a trip to San Francisco." accent={["San", "Francisco"]} />
          </h2>
        </div>
        <p className="lede text-muted lg:pb-2">
          Most programmes fly you somewhere and hand you a lanyard. Atlas is built around the people you go with: who you
          live with, who you build next to, and who picks up the phone a year later.
        </p>
      </div>
      <ul className="mt-14 grid gap-4 md:grid-cols-2">
        {PILLARS.map((p, i) => (
          <Reveal
            key={p.title}
            as="li"
            delay={(i % 2) * 110}
            className="card-hover group grid overflow-hidden rounded-card border border-line bg-surface sm:grid-cols-[0.9fr_1fr]"
          >
            <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:min-h-56">
              <Image
                src={p.photo}
                alt=""
                fill
                sizes="(min-width: 768px) 22vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div aria-hidden className="absolute inset-0 bg-atlas-800 opacity-25 mix-blend-color transition-opacity duration-500 group-hover:opacity-0" />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-7">
              <h3 className="font-display text-xl">{p.title}</h3>
              <p className="mt-2 text-muted">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function WhySF() {
  return (
    <section id="san-francisco" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_85%_10%,rgba(126,78,191,0.25),transparent)]" />
      <div className="section-y container-x relative">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow>Next stop</Eyebrow>
            <h2 className="heading-2">
              <SplitText text={WHY_SF.title} accent={["San", "Francisco"]} />
            </h2>
          </div>
          <p className="lede text-muted lg:pb-2">{WHY_SF.lede}</p>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_SF.reasons.map((r, i) => (
            <Reveal key={r.title} as="li" delay={i * 90} className="card-hover rounded-card border border-line bg-surface p-7">
              <h3 className="font-display text-xl">{r.title}</h3>
              <p className="mt-3 text-muted">{r.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Season2() {
  return (
    <section id="season-2" className="mx-2 rounded-panel bg-white text-ink sm:mx-4">
      <div className="section-y container-x grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Eyebrow light>Season 2 in San Francisco</Eyebrow>
          <h2 className="heading-2">
            We&apos;re not asking you to apply. We&apos;re looking for a <Em light>fit.</Em>
          </h2>
          <p className="lede mt-6 text-ink-muted">{SEASON_2.when}</p>
          <ul className="mt-10 space-y-4">
            {SEASON_2.fit.map((f, i) => (
              <Reveal key={f} as="li" delay={i * 80} className="flex gap-3.5 text-lg">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-atlas-500 text-white">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {f}
              </Reveal>
            ))}
          </ul>
          <Button href={LINKS.interest} variant="dark" className="mt-12">
            Tell us what you&apos;re building <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>
        </div>
        <div className="flex flex-col gap-4">
          <Reveal variant="clip" className="overflow-hidden rounded-card">
            <div className="relative aspect-[4/3]">
              <Image src="/photos/lounge-2.jpg" alt="Season 1 cohort working in a shared lounge" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="rounded-card bg-atlas-50 p-7">
            <h3 className="font-display text-xl">Where your support goes</h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {SEASON_2.support.map((s) => (
                <div key={s.label}>
                  <p className="font-semibold text-atlas-700">{s.label}</p>
                  <p className="mt-1 text-sm text-ink-muted">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Season1() {
  return (
    <section id="season-1" className="section-y container-x">
      <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:gap-20">
        <div>
          <Eyebrow>Season 1 in Toronto</Eyebrow>
          <h2 className="heading-2">
            <Em>{SEASON_1.city}</Em>, {SEASON_1.date}
          </h2>
          <p className="lede mt-6 text-muted">{SEASON_1.blurb}</p>
          <dl className="mt-10 flex gap-10 border-t border-line pt-8">
            {SEASON_1.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-gradient text-5xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-subtle">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <Reveal variant="clip" className="overflow-hidden rounded-card">
            <div className="relative aspect-[4/5]">
              <Image src="/photos/toronto.jpg" alt="Toronto skyline with the CN Tower" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_35%]" />
              <div aria-hidden className="absolute inset-0 bg-atlas-800 opacity-45 mix-blend-color" />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent" />
              <p className="absolute bottom-5 left-5 flex items-center gap-2 rounded-lg bg-ink/70 px-3 py-2 text-sm text-atlas-100 backdrop-blur">
                <TrainFront className="size-4 text-atlas-300" /> By train from Montréal, May 2026
              </p>
            </div>
          </Reveal>
        </div>
      </div>
      <div className="mt-14 grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:grid-cols-4">
        {SEASON_1.photos.map((p, i) => (
          <Reveal key={p.src} variant="clip" delay={(i % 4) * 90} className={cn("group overflow-hidden rounded-card", p.wide && "col-span-2")}>
            <div className="relative h-full">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={p.wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div aria-hidden className="absolute inset-0 bg-atlas-800 opacity-25 mix-blend-color transition-opacity duration-500 group-hover:opacity-0" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** One alum, one sentence, one concrete outcome. After Cansbridge's pull quote. */
function Quote() {
  return (
    <section className="px-2 sm:px-4">
      <figure className="relative isolate overflow-hidden rounded-panel bg-gradient-to-br from-atlas-600 via-atlas-700 to-atlas-900">
        <Image src="/atlas-star.png" alt="" width={420} height={420} aria-hidden className="absolute -top-16 -right-16 -z-10 opacity-15" />
        <div className="section-y container-x max-w-5xl text-center">
          <blockquote className="font-display text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.15] text-balance">
            &ldquo;{QUOTE.text}&rdquo;
          </blockquote>
          <figcaption className="mt-8 text-atlas-100">
            <span className="font-semibold text-white">{QUOTE.name}</span>
            <span className="mt-1 block text-sm">{QUOTE.outcome}</span>
          </figcaption>
        </div>
      </figure>
    </section>
  );
}

function Stories() {
  const [featured, ...rest] = STORIES;
  return (
    <section className="relative overflow-hidden border-t border-line bg-gradient-to-b from-atlas-900/70 to-ink">
      <div className="section-y container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Stories</Eyebrow>
            <h2 className="heading-2">
              <SplitText text="The trip ends. The momentum doesn't." accent={["momentum"]} />
            </h2>
          </div>
          <Button href="/stories" variant="ghost" className="self-start md:self-auto">
            All stories <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>
        </div>
        <dl className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
          {OUTCOMES.map((o) => (
            <div key={o.label} className="bg-ink/80 p-6 sm:p-7">
              <dt className="sr-only">{o.label}</dt>
              <dd className="font-display text-gradient text-4xl">{o.value}</dd>
              <dd className="mt-2 text-sm text-muted">{o.label}</dd>
            </div>
          ))}
        </dl>
        <StoryCard story={featured} className="mt-4" />
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(0, 3).map((s) => (
            <StoryCard key={s.slug} story={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section id="partners" className="section-y border-t border-line">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Eyebrow>Partners</Eyebrow>
            <h2 className="heading-2">Season 1 was made possible by</h2>
          </div>
          <p className="lede text-muted lg:pb-2">
            Firms and donors who backed twenty students before there was a track record. Season 2 builds on their trust.
          </p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SPONSORS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover flex h-28 items-center justify-center rounded-card border border-white/20 bg-white p-6"
              >
                <Image src={s.logo} alt={s.name} width={160} height={64} className="max-h-14 w-auto object-contain" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-sm font-semibold text-subtle">The cohort has been in the room with</p>
      </div>
      <Marquee duration={60} gap="0.75rem" fade className="mt-5">
        {FIRMS.map((f) => (
          <div key={f.name} className="flex h-20 w-40 items-center justify-center rounded-card border border-ink-line bg-white px-5">
            <Image src={f.logo} alt={f.name} width={120} height={48} className="max-h-10 w-auto object-contain" />
          </div>
        ))}
      </Marquee>
    </section>
  );
}

function Support() {
  return (
    <section id="support" className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(126,78,191,0.3),transparent)]" />
      <div className="section-y container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="justify-center">Back Atlas</Eyebrow>
          <h2 className="heading-2">
            Fund the next founder&apos;s <Em>first big room.</Em>
          </h2>
          <p className="lede mt-6 text-muted">Atlas is free for the cohort. Sponsors and donors cover the house, the flights and the programme.</p>
        </div>
        <div className="mt-14 grid gap-4 lg:grid-cols-[1.1fr_1fr]">
          {/* Donors: a face, amounts tied to impact, and the trust lines right beside the ask. */}
          <div className="flex flex-col overflow-hidden rounded-card border border-line bg-surface">
            <div className="relative aspect-[16/7]">
              <Image src="/photos/cohort-osler.jpg" alt="Season 1 cohort" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-[50%_35%]" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <p className="font-display absolute bottom-5 left-6 text-2xl sm:left-8">Donate</p>
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <p className="text-muted">Alumni, parents, angels: pick what your gift covers, or give any amount.</p>
              <ul className="mt-6 space-y-2.5">
                {GIFTS.map((g) => (
                  <li key={g.amount}>
                    <a
                      href={LINKS.donate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "card-hover group flex items-center gap-4 rounded-xl border px-5 py-4",
                        g.featured ? "border-gold-400/50 bg-gold-400/[0.07]" : "border-line bg-ink/40",
                      )}
                    >
                      <span className="font-display w-20 shrink-0 text-xl">{g.amount}</span>
                      <span className="flex-1 text-sm text-muted">{g.impact}</span>
                      {g.featured && (
                        <span className="rounded-md bg-gold-400/15 px-2 py-1 text-xs font-semibold whitespace-nowrap text-gold-200">
                          Most impact
                        </span>
                      )}
                      <ArrowUpRight className="size-4 shrink-0 text-subtle transition-colors group-hover:text-white" />
                    </a>
                  </li>
                ))}
              </ul>
              <SponsorButton href={LINKS.donate} className="mt-6 w-full py-3.5 text-base">
                Give any amount
              </SponsorButton>
              <ul className="mt-6 space-y-2 text-sm text-subtle">
                {TRUST.map((t) => (
                  <li key={t} className="flex gap-2.5">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-atlas-300" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sponsors: tiers that build on each other, top tier made scarce. */}
          <div className="flex flex-col rounded-card border border-line bg-surface p-6 sm:p-8">
            <h3 className="font-display text-2xl">Sponsor a season</h3>
            <p className="mt-2 text-muted">Meet 15 founders who are already building, before anyone else does.</p>
            <ol className="mt-6 space-y-3">
              {SPONSOR_TIERS.map((t, i) => (
                <li
                  key={t.name}
                  className={cn(
                    "rounded-xl border p-5",
                    t.featured ? "border-atlas-300/50 bg-gradient-to-br from-atlas-500/25 to-atlas-800/20" : "border-line bg-ink/40",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-lg">{t.name}</p>
                    {t.note && <span className="rounded-md bg-atlas-500/25 px-2 py-1 text-xs font-semibold text-atlas-100">{t.note}</span>}
                  </div>
                  {i > 0 && <p className="mt-1 text-xs text-subtle">Everything in {SPONSOR_TIERS[i - 1].name.toLowerCase()}, plus</p>}
                  <ul className="mt-3 space-y-1.5">
                    {t.perks.map((p) => (
                      <li key={p} className="flex gap-2 text-sm text-muted">
                        <Check className="mt-0.5 size-4 shrink-0 text-atlas-300" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <p className="text-sm text-subtle">You&apos;d join our Season 1 backers</p>
              <ul className="mt-3 grid grid-cols-4 gap-2">
                {SPONSORS.map((s) => (
                  <li key={s.name} className="flex h-12 items-center justify-center rounded-lg bg-white px-2.5">
                    <Image src={s.logo} alt={s.name} width={80} height={32} className="max-h-7 w-auto object-contain" />
                  </li>
                ))}
              </ul>
            </div>
            <SponsorButton href={LINKS.sponsor} className="mt-auto w-full py-3.5 text-base lg:mt-6">
              Become a sponsor
            </SponsorButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ventures() {
  return (
    <section className="px-2 pb-2 sm:px-4 sm:pb-4">
      <div className="relative isolate overflow-hidden rounded-panel">
        <Image src="/photos/breakfast.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-atlas-900/40" />
        <div className="section-y container-x">
          <div className="max-w-xl">
            <Image src="/ventures/mvc-logo-white.png" alt="McGill Ventures" width={180} height={60} className="h-12 w-auto" />
            <h2 className="font-display mt-8 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] text-balance">
              Atlas is a <Em>McGill Ventures</Em> project.
            </h2>
            <p className="lede mt-5 text-muted">
              McGill Ventures is Montreal&apos;s student-run venture capital organization. Analyst programmes, a student
              fund, pitch competitions and events that connect students with the startup ecosystem all year round.
            </p>
            <Button href={LINKS.ventures} className="mt-9">
              Visit McGill Ventures <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Bookends the hero: the bridge returns with one question and both asks. */
function Closing() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/photos/golden-gate.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_75%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-atlas-800 opacity-45 mix-blend-color" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink/30" />
      <div className="section-y container-x text-center">
        <h2 className="heading-2 mx-auto max-w-3xl">
          <SplitText text="What will you build in San Francisco?" accent={["San", "Francisco"]} />
        </h2>
        <p className="lede mx-auto mt-6 max-w-xl text-muted">Founders, tell us what you&apos;re shipping. Backers, help us get them there.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href={LINKS.interest}>
            I want in <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Button>
          <SponsorButton href="#support">Back Atlas</SponsorButton>
        </div>
      </div>
    </section>
  );
}
