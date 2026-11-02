import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { StoryCard } from "@/components/StoryCard";
import { Marquee, Reveal, SplitText, Starfield } from "@/components/motion";
import { GoldenGate } from "@/components/GoldenGate";
import { FIRMS, HERO_PHOTOS, LINKS, PILLARS, SEASON_1, SEASON_2, SPONSORS, STORIES, WHY_SF } from "@/content";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Tagline />
        <Why />
        <WhySF />
        <Season2 />
        <Season1 />
        <Stories />
        <Partners />
        <Support />
        <Ventures />
      </main>
      <Footer />
    </>
  );
}

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={cn("mb-4 text-sm font-semibold", light ? "text-atlas-600" : "text-atlas-300")}>{children}</p>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-16">
      <div
        aria-hidden
        className="animate-orb pointer-events-none absolute -top-40 -left-40 size-[34rem] rounded-full bg-atlas-500/35 blur-3xl"
      />
      <div
        aria-hidden
        className="animate-orb pointer-events-none absolute -right-32 -bottom-48 size-[30rem] rounded-full bg-atlas-700/40 blur-3xl [animation-delay:-8s]"
      />
      <Starfield className="[mask-image:linear-gradient(to_bottom,#000_60%,transparent)]" />

      <div className="relative mx-auto grid max-w-7xl lg:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center px-4 pt-14 pb-12 sm:px-6 lg:pt-20 lg:pb-16">
          <Reveal trigger="load" as="p" className="text-sm font-semibold text-atlas-300">
            Season 2 · San Francisco · 2027
          </Reveal>
          <h1 className="mt-3">
            <span className="wordmark text-gradient block text-[clamp(5rem,14vw,10rem)] leading-[0.9]">Atlas</span>
            <span className="font-display mt-4 block text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.05] text-balance">
              <SplitText text="Where Canada's boldest student founders go to build, together." trigger="load" delay={200} />
            </span>
          </h1>
          <Reveal trigger="load" delay={700} as="p" className="mt-6 max-w-lg text-lg text-white/65">
            A cohort of 15. A house in San Francisco. A fund so cost never decides who gets to go. Run by McGill
            Ventures.
          </Reveal>
          <Reveal trigger="load" delay={900} className="mt-8 flex flex-wrap gap-3">
            <Button href="#season-2">
              See if you fit <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button href="/stories" variant="ghost">
              Where alumni ended up
            </Button>
          </Reveal>
        </div>

        <div className="relative h-[28rem] overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] lg:h-auto">
          <div className="absolute inset-0 flex justify-center gap-3 px-4 [mask-image:linear-gradient(to_bottom,#000_65%,transparent)] [transform:perspective(1400px)_rotateY(-10deg)_rotateZ(3deg)_scale(1.12)]">
            {HERO_PHOTOS.map((col, i) => (
              <Marquee
                key={i}
                direction={i ? "down" : "up"}
                duration={i ? 56 : 48}
                gap="0.75rem"
                fade
                pauseOnHover={false}
                className="h-full w-1/2 max-w-[17rem]"
              >
                {col.map((src, j) => (
                  <div key={src} className="relative aspect-[4/5] w-full overflow-hidden rounded-xl">
                    <Image src={src} alt="" fill sizes="(min-width: 1024px) 280px, 50vw" className="object-cover" priority={j < 2} />
                  </div>
                ))}
              </Marquee>
            ))}
          </div>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink" />
        </div>
      </div>
      <GoldenGate className="relative -mt-16 h-[clamp(7rem,22vw,20rem)]" />
    </section>
  );
}

function WhySF() {
  return (
    <section className="relative overflow-hidden border-t border-white/10">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(126,78,191,0.22),transparent)]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Eyebrow>Next stop</Eyebrow>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-balance">
            <SplitText text={WHY_SF.title} />
          </h2>
          <p className="mt-6 text-lg text-white/60">{WHY_SF.lede}</p>
          <Route />
        </div>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {WHY_SF.reasons.map((r, i) => (
            <Reveal key={r.title} as="li" delay={i * 90} className="bg-ink p-7">
              <h3 className="font-display text-xl">{r.title}</h3>
              <p className="mt-2 text-white/60">{r.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Montreal to San Francisco as a flight arc, with the Atlas star in transit. */
function Route() {
  return (
    <div className="mt-12">
      <svg viewBox="0 0 400 120" className="w-full max-w-md" aria-hidden>
        <path d="M30 95 Q200 -15 370 95" fill="none" stroke="#a989cc" strokeWidth="1.5" strokeDasharray="4 6" />
        <circle cx="30" cy="95" r="5" fill="#fff" />
        <circle cx="370" cy="95" r="5" fill="#7e4ebf" />
        <circle cx="370" cy="95" r="11" fill="none" stroke="#7e4ebf" strokeOpacity="0.5" />
        <image href="/atlas-star.png" x="186" y="22" width="28" height="28" />
      </svg>
      <div className="flex max-w-md justify-between text-sm">
        <span>
          <span className="block font-semibold">Montréal</span>
          <span className="text-white/50">Home base</span>
        </span>
        <span className="text-right">
          <span className="block font-semibold text-atlas-300">San Francisco</span>
          <span className="text-white/50">Season 2</span>
        </span>
      </div>
    </div>
  );
}

function Tagline() {
  const line = "Montreal builds different · It's time the rest of the world knows it · ";
  return (
    <div className="border-y border-white/10 bg-atlas-900/60 py-4">
      <Marquee duration={50} gap="0">
        {[0, 1, 2].map((i) => (
          <span key={i} className="font-display pr-2 text-lg whitespace-nowrap text-white/70">
            {line}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function Why() {
  return (
    <section id="why" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
      <div className="max-w-3xl">
        <Eyebrow>Why Atlas</Eyebrow>
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-balance">
          <SplitText text="More than a trip to San Francisco." />
        </h2>
        <p className="mt-6 text-lg text-white/60">
          Most programmes fly you somewhere and hand you a lanyard. Atlas is built around the people you go with: who
          you live with, who you build next to, and who picks up the phone a year later.
        </p>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-2">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 120} as="article" className="group overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={p.photo}
                alt=""
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-2xl">{p.title}</h3>
              <p className="mt-2 text-white/60">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Season2() {
  return (
    <section id="season-2" className="bg-white text-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow light>Season 2 · {SEASON_2.city}</Eyebrow>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-balance">
            We&apos;re not asking you to apply. We&apos;re looking for a fit.
          </h2>
          <p className="mt-6 text-lg text-ink/60">
            {SEASON_2.when}. {SEASON_2.anchor}.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-ink/10 py-6">
            {SEASON_2.facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-2xl whitespace-nowrap text-atlas-600 sm:text-4xl">{f.value}</dd>
                <dd className="mt-1 text-sm text-ink/55">{f.label}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 space-y-3">
            {SEASON_2.fit.map((f) => (
              <li key={f} className="flex gap-3 text-lg">
                <Check className="mt-1 size-5 shrink-0 text-atlas-500" />
                {f}
              </li>
            ))}
          </ul>
          <Button href={LINKS.interest} variant="dark" className="mt-10">
            Tell us what you&apos;re building <ArrowRight className="size-4" />
          </Button>
        </div>
        <div className="flex flex-col gap-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/photos/lounge-2.jpg" alt="Season 1 cohort working in a shared lounge" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="rounded-xl bg-atlas-50 p-6 sm:p-8">
            <h3 className="font-display text-xl">Where your support goes</h3>
            <div className="mt-5 grid gap-5 sm:grid-cols-3">
              {SEASON_2.support.map((s) => (
                <div key={s.label}>
                  <p className="font-semibold text-atlas-700">{s.label}</p>
                  <p className="mt-1 text-sm text-ink/60">{s.body}</p>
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
    <section id="season-1" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <Eyebrow>Season 1</Eyebrow>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">{SEASON_1.title}</h2>
          <p className="mt-6 text-lg text-white/60">{SEASON_1.blurb}</p>
        </div>
        <dl className="flex gap-10">
          {SEASON_1.stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-gradient text-5xl">{s.value}</dd>
              <dd className="mt-1 text-sm text-white/50">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-12 grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] md:grid-cols-4">
        {SEASON_1.photos.map((p, i) => (
          <Reveal key={p.src} variant="clip" delay={(i % 4) * 90} className={cn("overflow-hidden rounded-lg", p.wide && "col-span-2")}>
            <div className="relative h-full">
              <Image src={p.src} alt={p.alt} fill sizes={p.wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Stories() {
  const [featured, ...rest] = STORIES;
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-atlas-900/70 to-ink">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Stories</Eyebrow>
            <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-balance">
              <SplitText text="The trip ends. The momentum doesn't." />
            </h2>
          </div>
          <Button href="/stories" variant="ghost">
            All stories <ArrowRight className="size-4" />
          </Button>
        </div>
        <StoryCard story={featured} className="mt-12" />
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
    <section id="partners" className="bg-white py-24 text-ink md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <Eyebrow light>Partners</Eyebrow>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-balance">
            Season 1 was made possible by
          </h2>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SPONSORS.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex h-28 items-center justify-center rounded-lg border border-ink/10 bg-white p-6 transition-colors hover:border-atlas-400"
              >
                <Image src={s.logo} alt={s.name} width={160} height={64} className="max-h-14 w-auto object-contain" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-sm font-semibold text-ink/50">The cohort has been in the room with</p>
      </div>
      <Marquee duration={60} gap="0.75rem" fade className="mt-5">
        {FIRMS.map((f) => (
          <div key={f.name} className="flex h-20 w-40 items-center justify-center rounded-lg border border-ink/10 bg-white px-5">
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
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_0%,rgba(126,78,191,0.35),transparent)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Back Atlas</Eyebrow>
          <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] text-balance">
            Fund the next founder&apos;s first big room.
          </h2>
          <p className="mt-6 text-lg text-white/60">
            Atlas is free for the cohort. Sponsors and donors cover the house, the flights and the programme.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-xl border border-white/10 bg-white/[0.04] p-8">
            <h3 className="font-display text-2xl">Sponsor a season</h3>
            <p className="mt-3 flex-1 text-white/60">
              Put your firm in front of 15 founders who are already building, and meet them before anyone else does.
            </p>
            <Button href={LINKS.sponsor} className="mt-8 self-start">
              Talk to the team <ArrowRight className="size-4" />
            </Button>
          </div>
          <div className="flex flex-col rounded-xl border border-white/10 bg-white/[0.04] p-8">
            <h3 className="font-display text-2xl">Donate</h3>
            <p className="mt-3 flex-1 text-white/60">
              Alumni, parents, angels: any amount helps a student founder get to San Francisco.
            </p>
            <Button href={LINKS.donate} variant="purple" className="mt-8 self-start">
              Give to Atlas <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ventures() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image src="/photos/breakfast.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/40" />
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
        <div className="max-w-xl">
          <Image src="/ventures/mvc-logo-white.png" alt="McGill Ventures" width={180} height={60} className="h-12 w-auto" />
          <h2 className="font-display mt-8 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] text-balance">
            Atlas is a McGill Ventures project.
          </h2>
          <p className="mt-5 text-lg text-white/70">
            McGill Ventures is Montreal&apos;s student-run venture capital organization. Analyst programmes, a
            student fund, pitch competitions and events that connect students with the startup ecosystem all year
            round.
          </p>
          <Button href={LINKS.ventures} className="mt-8">
            Visit McGill Ventures <ArrowUpRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
