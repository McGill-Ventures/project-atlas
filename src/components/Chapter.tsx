import { Landmark, landmarkCols } from "@/components/pixel/Landmark";
import { CHAPTERS, type ChapterId } from "@/content";

// Hyphenated words stay whole, so "pre-seed" never leaves "seed." alone and a name never breaks at its hyphen.
export const keepWhole = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );

export function Chapter({ id, children }: { id: ChapterId; children: React.ReactNode }) {
  const { field, ink, label } = CHAPTERS.find((chapter) => chapter.id === id)!;
  return (
    <section id={id} className="chapter" style={{ "--field": field, "--ink": ink } as React.CSSProperties}>
      <div className="wrap">
        <header data-reveal="pin" style={{ "--lm-cols": landmarkCols(id) } as React.CSSProperties}>
          <h2>{label.replace(/ (\d)/g, "\u00a0$1")}</h2>
          <div className="chapter-meta" aria-hidden="true">
            <Landmark id={id} className="chapter-landmark" />
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
