# Project Atlas

Website for Project Atlas, the McGill Ventures founder cohort.
Live site today: https://www.project-atlas.ca (this repo is the redesign, target launch December 1).

The site is one scrollable page.
The hero is Yueran's "Atlas Flight": a flight from Montréal to San Francisco that lands on a 3D map with one landmark pin per section.
Clicking a pin or a building scrolls to its section below.
The nav stays on top the whole way.

## Run it

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Where things live

- `src/content.ts` holds the links, the section list (`CHAPTERS`) and the data behind every list on the page.
- `src/app/page.tsx` is the page: the hero mount points, then one `Chapter` per section.
- `src/components/Nav.tsx` is the top nav, which highlights the section on screen.
- `src/app/globals.css` is all the styling, in plain CSS.
- `public/flight/flight.js` is the hero (three.js plus the flight and map code).
- `public/photos/` holds the photos used in the sections.

## The hero bundle

`public/flight/flight.js` is generated.
Regenerate it, never hand-edit it.

```bash
node scripts/build-flight.mjs
```

The source is `scripts/atlas-flight.html`, a saved copy of Yueran's artifact (https://claude.ai/artifact/1cpGQT7Jr6kXThDAvQU3VT).
The script pulls the app script out of that HTML and patches it for this page.
The patches make pins and buildings scroll to sections, let the wheel scroll the page, and pause drawing while the sections cover the hero.
Each patch must match an exact number of times, so a changed artifact fails loudly.
The script works from any directory, and takes another artifact file as its first argument.

The pin labels, flight captions and hero title live inside the bundle.
To change them, save the new artifact over `scripts/atlas-flight.html` and regenerate.
The section ids and colours in `CHAPTERS` must match the pins inside the bundle.

## Design rules

- Fonts: Red Hat Display 900 for display type, Red Hat Text for everything else.
- Each section has one field colour and one ink colour, set in `CHAPTERS` and shared with its map pin.
- Buttons are square-cornered.
- Without WebGL or JavaScript the hero is dropped and the sections stand on their own.
- The flight is skipped under `prefers-reduced-motion`.

## Photo sources

- `cohort-osler.jpg` was supplied by the team.
- `north-star.jpg` comes from the McGill Ventures site (`public/events/northstar_2026/ns26_03.jpg`).
- The other photos and posters were taken from the Atlas Flight artifact.
- Map credits are listed in the Contact section of the page.
