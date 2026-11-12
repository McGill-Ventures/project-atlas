# Project Atlas

![Scrolling through the site from the hero to the footer](docs/media/atlas-scroll.gif)

![The hero after the flight lands on San Francisco](docs/media/hero.png)

| | |
|---|---|
| ![The destination](docs/media/season2.png) | ![The gap](docs/media/why.png) |
| ![The first trip](docs/media/season1.png) | ![The alumni](docs/media/builders.png) |
| ![The community](docs/media/events.png) | ![The crew](docs/media/team.png) |
| ![The fuel](docs/media/back.png) | ![The signal](docs/media/contact.png) |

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
- `src/app/page.tsx` is the page: the hero mount points, then one chapter per section.
- `src/components/chapters/` has one component and one CSS module per section.
- `src/components/Chapter.tsx` is the shared section header: the pin tag, the landmark name, the landmark figure and the title.
- `src/components/pixel/` is the pixel kit: `PixelPhoto`, `CountUp`, `BlockMeter`, `DotField`, `Landmark`, `SfMap`, `PlaceIcon`, `SocialIcon`, `Plane`.
- `src/components/Nav.tsx` is the top nav, which highlights the section on screen and moves the plane with scroll.
- `src/components/InView.tsx` marks `[data-reveal]` elements with `data-in` once they are on screen. The CSS does the rest.
- `src/app/globals.css` holds the hero, the nav, the tokens and the shared utilities (`.label`, `.notch`, `.block`, `.button`).
- `public/flight/flight.js` is the hero (three.js plus the flight and map code).
- `public/photos/` holds the photos used in the sections.
- `public/maps/sf.png` is the San Francisco map in Season 2, generated from OpenStreetMap data. Regenerate it, never hand-edit it.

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

- Fonts: Red Hat Display 900 for display type, Red Hat Text for everything else, Jersey 15 only for small labels (the `.label` class).
- Each section has one field colour and one ink colour, set in `CHAPTERS` and shared with its map pin.
- Everything sits on a 4px grid. Corners are stair-stepped (`.notch`), never rounded. Shadows are hard offsets (`.block`), never blurred.
- Data is drawn with blocks, to scale, with no unit notes.
- Motion runs in steps, once, when a thing enters view. Hidden start states only apply under `.js` and `prefers-reduced-motion: no-preference`.
- The Donate button is the only yellow element on the page. Keep it that way.
- Without WebGL or JavaScript the hero is dropped and the sections stand on their own.
- The flight is skipped under `prefers-reduced-motion`.

## Photo sources

- `cohort-osler.jpg` was supplied by the team.
- The Toronto, North Star and Scarlet Pitch photos and Emiko's headshot come from the McGill Ventures site repo (`public/events/` and `public/growth-studio/`), scaled down to 2000px.
- The other three headshots were supplied by the team.
- The Cal Hacks photos (`calhacks-*.jpg`, `sf-night.jpg`) are Thai's own, from his Cal Hacks 13.0 write-up.
- The two posters were taken from the Atlas Flight artifact.
- Map credits are listed in the Contact section of the page.
