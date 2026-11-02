import Image from "next/image";
import type { Story } from "@/content";
import { cn } from "@/lib/utils";

export function StoryCard({ story, className, priority }: { story: Story; className?: string; priority?: boolean }) {
  const initials = story.name
    .split(/[\s&]+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("");

  if (story.featured) {
    return (
      <article
        id={story.slug}
        className={cn("grid overflow-hidden rounded-card border border-line bg-surface md:grid-cols-[2fr_3fr]", className)}
      >
        <div className="relative aspect-[4/3] md:aspect-auto">
          {story.photo && (
            <Image
              src={story.photo}
              alt={`${story.name}, Atlas Season 1`}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover object-[50%_30%]"
              priority={priority}
            />
          )}
        </div>
        <div className="flex flex-col justify-center gap-4 p-6 sm:p-10">
          <p className="text-sm font-semibold text-atlas-300">{story.status}</p>
          <h3 className="font-display text-3xl leading-tight sm:text-4xl">{story.headline}</h3>
          <p className="text-muted">{story.body}</p>
          <p className="text-sm text-subtle">{story.name}, Atlas Season 1</p>
        </div>
      </article>
    );
  }

  return (
    <article
      id={story.slug}
      className={cn(
        "flex flex-col gap-5 rounded-card border border-line bg-surface p-6",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="grid size-12 place-items-center rounded-full bg-gradient-to-br from-atlas-400 to-atlas-800 font-display text-lg">
          {initials}
        </span>
        <span className="rounded-md bg-atlas-500/15 px-2.5 py-1 text-xs font-semibold text-atlas-200">
          {story.status}
        </span>
      </div>
      <div>
        <h3 className="font-display text-xl">{story.name}</h3>
        <p className="mt-1 text-fg">{story.headline}</p>
      </div>
      <p className="text-sm leading-relaxed text-subtle">{story.body}</p>
    </article>
  );
}
