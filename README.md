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
- `src/components/RouteMap.tsx` is the route section: an ASCII map (`AsciiMap.tsx`, canvas, after Graypass) and a departures board that spotlights each route on hover. Season data is `SEASONS` in content.
- `src/lib/land-mask.ts` is generated from Natural Earth coastlines and lakes by `scripts/gen-land-mask.cjs`. Regenerate it, never hand-edit it.
- `src/components/motion/` is copied from the McGill Ventures site (reveal, split text, marquee, starfield).
- `public/photos/` holds Season 1 (Toronto Tech Week) photos, resized to 2000px.

## Design rules

- Colour split: about 60% ink, 30% Atlas violet (`atlas-*` tokens), 10% gold (`gold-*`).
- Gold is the one warm accent, taken from the bridge photo's sunset. It means giving: the giving buttons are glass with a gold rim and a gold heart, quieter than the violet main button. The one exception is the route map, where San Francisco's landing ripple and the Golden Gate flash gold for a moment. The current season is shown brightest (near white), past seasons in violet.
- Text that needs emphasis uses `accent-sweep` (dark backgrounds) or `accent-sweep-light` (white panels). Emphasis is colour only, never a font change.
- Photos get a violet tint (`bg-atlas-800 mix-blend-color`) so they share one palette.
- Fonts: Plus Jakarta Sans for all text. Instrument Serif appears only inside the "Atlas" logotype.
- Headings use regular weight with tight tracking. Heavy weight is saved for the hero key phrase.
- Buttons are square-cornered, not pills.
- All motion stops under `prefers-reduced-motion`.

## Photo credits

Hero city reel photos are from Unsplash, under the Unsplash License:

- New York: Neil Cooper (unsplash.com/photos/6d0AJwfpD1Y)
- London: Charles Postiaux (unsplash.com/photos/Q6UehpkBSnQ)
- Berlin: Christian Lue (unsplash.com/photos/mjYCTlJCY7E)
- Tokyo: Marek Okon (unsplash.com/photos/3-esk8zPwPY)
- Seoul: Mita 64 (unsplash.com/photos/RT3a2TK1RgY)
- Singapore: Mike Enerio (unsplash.com/photos/7ryPpZK1qV8)
- Shanghai: Michael Held (unsplash.com/photos/R73UAJIOF-I)

Montréal, Toronto and the Golden Gate photos were supplied by the team.
