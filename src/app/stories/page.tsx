import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { StoryCard } from "@/components/StoryCard";
import { SplitText } from "@/components/motion";
import { LINKS, STORIES } from "@/content";

export const metadata: Metadata = {
  title: "Stories",
  description: "Where Project Atlas alumni ended up: hackathon wins, new startups and fundraising rounds.",
};

export default function StoriesPage() {
  const [featured, ...rest] = STORIES;
  return (
    <>
      <Nav />
      <main className="relative overflow-hidden pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[36rem] bg-[radial-gradient(ellipse_70%_60%_at_30%_0%,rgba(126,78,191,0.35),transparent)]"
        />
        <section className="relative mx-auto max-w-7xl px-4 pt-20 pb-12 sm:px-6 md:pt-28">
          <p className="mb-4 text-sm font-semibold text-atlas-300">Stories</p>
          <h1 className="font-display max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.98] text-balance">
            <SplitText text="Where Atlas alumni ended up." trigger="load" accent={["Atlas"]} />
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Atlas is one week. What happens after is the point. Hackathon podiums, new companies, first rounds: here
            is what the cohort has been up to.
          </p>
        </section>

        <section className="relative mx-auto max-w-7xl px-4 pb-24 sm:px-6">
          <StoryCard story={featured} priority />
          <h2 className="font-display mt-20 text-3xl">Founders building now</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
            <article className="flex flex-col justify-between gap-6 rounded-card border border-dashed border-atlas-400/40 p-6">
              <div>
                <h3 className="font-display text-xl">Your story next</h3>
                <p className="mt-2 text-sm leading-relaxed text-subtle">
                  Season 2 is 15 founders in San Francisco. If you are building, we want to hear about it.
                </p>
              </div>
              <Button href="/#season-2" variant="ghost" className="self-start">
                See if you fit <ArrowRight className="size-4" />
              </Button>
            </article>
          </div>
          <p className="mt-16 text-sm text-subtle">
            Atlas alum with news to share?{" "}
            <a href={`mailto:${LINKS.email}`} className="text-atlas-300 underline-offset-4 hover:underline">
              Tell us
            </a>
            .
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
