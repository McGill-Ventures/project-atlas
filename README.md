# Project Atlas

Website for Project Atlas, the McGill Ventures founder cohort.
Live site today: https://www.project-atlas.ca (this repo is the redesign, target launch December 1).

## Run it

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Where things live

- `src/content.ts` holds every editable word, link, logo and photo. Edit copy here, not in the pages.
- Anything in `[square brackets]` is placeholder copy waiting on real content.
- `src/app/page.tsx` is the home page, one function per section.
- `src/app/stories/page.tsx` is the alumni stories page.
- `src/components/Ticket.tsx` is the season ticket (Season 2 in the hero, Season 1 beside Toronto).
- `src/components/motion/` is copied from the McGill Ventures site (reveal, split text, marquee, starfield).
- `public/photos/` holds Season 1 (Toronto Tech Week) photos, resized to 2000px.

## Design rules

- Colour split: about 60% ink, 30% Atlas violet (`atlas-*` tokens), 10% gold (`gold-*`).
- Gold is the one warm accent, taken from the bridge photo's sunset. Use it only for giving and sponsoring, and for "live" signals. No other hues.
- Text that needs emphasis uses `accent-sweep` (dark backgrounds) or `accent-sweep-light` (white panels). Inside headings it switches to the serif.
- Photos get a violet tint (`bg-atlas-800 mix-blend-color`) so they share one palette.
- Fonts: Instrument Serif for the "Atlas" wordmark and accent words, Plus Jakarta Sans for headings, Inter for body text.
- Buttons are square-cornered, not pills.
- All motion stops under `prefers-reduced-motion`.
