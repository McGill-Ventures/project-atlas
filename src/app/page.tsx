import Script from "next/script";
import { CHAPTER_VIEWS } from "@/components/chapters";
import { Nav } from "@/components/Nav";
import { CHAPTERS } from "@/content";

export default function Home() {
  return (
    <>
      <Nav />
      <h1 id="top" className="sr-only">Project Atlas</h1>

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
        {CHAPTERS.map(({ id }) => {
          const View = CHAPTER_VIEWS[id];
          return <View key={id} />;
        })}
      </main>
    </>
  );
}
