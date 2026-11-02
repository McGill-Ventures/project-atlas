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
- `src/components/GoldenGate.tsx` is the San Francisco bridge art in the hero.
- `src/components/motion/` is copied from the McGill Ventures site (reveal, split text, marquee, starfield).
- `public/photos/` holds Season 1 (Toronto Tech Week) photos, resized to 2000px.

## Design rules

- Black, Atlas purple (`atlas-*` tokens in `src/app/globals.css`) and white.
- Instrument Serif is only for the "Atlas" wordmark. Plus Jakarta Sans for headings, Manrope for body.
- Buttons are square-cornered, not pills.
