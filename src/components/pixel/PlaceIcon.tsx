import { pixelPath } from "./pixelPath";

// 14x14 art inside a stepped 1-unit outline. "." is the tile colour, every other character a fill from `fill`.
type Art = { tile: string; fill: Record<string, string>; rows: string[] };

const OUTLINE = [
  ".##############.",
  "##............##",
  ...Array<string>(12).fill("#..............#"),
  "##............##",
  ".##############.",
];

const SKY = "#bfe0ff";

const ICONS = {
  "Golden Gate Bridge": {
    tile: SKY,
    fill: { o: "#c0362c", d: "#8a2219", b: "#2f6fd6" },
    rows: [
      "..............",
      ".....o..o.....",
      ".....oooo.....",
      "....oo..oo....",
      "...o.o..o.o...",
      "..o..oooo..o..",
      ".o...o..o...o.",
      "o....o..o....o",
      "oooooooooooooo",
      "dddddoddoddddd",
      "bbbbbobbobbbbb",
      "bbbbbobbobbbbb",
      "bbbbbbbbbbbbbb",
      "bbbbbbbbbbbbbb",
    ],
  },
  "Founders, Inc.": {
    tile: "#ffffff",
    fill: { k: "#161616" },
    rows: [
      "..............",
      "............k.",
      "..........kkk.",
      "........kkkkk.",
      ".......kkkk...",
      "......kkk..kk.",
      "...kkk....kkk.",
      "...kkkkk..kkk.",
      ".....kkkk...k.",
      ".......kkkk...",
      "........kkkkk.",
      "..........kkk.",
      "............k.",
      "..............",
    ],
  },
  "Ferry Building": {
    tile: SKY,
    fill: { k: "#1b1830", s: "#e4e0d8", g: "#f2b705", b: "#2f6fd6" },
    rows: [
      "......kk......",
      ".....kkkk.....",
      ".....kssk.....",
      ".....kggk.....",
      ".....kggk.....",
      ".....kssk.....",
      ".....kssk.....",
      ".....kssk.....",
      ".kkkkkkkkkkkk.",
      ".kssssssssssk.",
      ".kskskssksksk.",
      ".kskskssksksk.",
      ".kssssssssssk.",
      "bbbbbbbbbbbbbb",
    ],
  },
  Anthropic: {
    tile: "#d4a27f",
    fill: { k: "#141413" },
    rows: [
      "..............",
      "..............",
      "..............",
      "...kkk..kk....",
      "...kkk..kk....",
      "..kk.kk..kk...",
      "..kk.kk..kk...",
      "..kk.kk..kk...",
      ".kkkkkkk..kk..",
      ".kk...kk..kk..",
      ".kk...kk..kk..",
      "..............",
      "..............",
      "..............",
    ],
  },
  "Hayes Valley": {
    tile: SKY,
    fill: { r: "#1b1830", p: "#e86a8e", t: "#3aa6a0", w: "#ffffff", g: "#3c9a4a", n: "#7a4a2a" },
    rows: [
      "..............",
      "..............",
      "......r....r..",
      ".....rrr..rrr.",
      "....rrrrrrrrrr",
      ".gg.pppppttttt",
      "ggggpwpwptwtwt",
      "ggggpwpwptwtwt",
      "ggggpppppttttt",
      ".gg.pwpwptwtwt",
      "..n.pwpwptwtwt",
      "..n.pprppttrtt",
      "..n.pprppttrtt",
      "gggggggggggggg",
    ],
  },
  OpenAI: {
    tile: "#ffffff",
    fill: { k: "#0d0d0d" },
    rows: [
      "..............",
      ".....kkk......",
      "....k..kkkk...",
      "..kk..k....k..",
      ".kkk.k..kk.k..",
      ".k.k.kkk..kk..",
      ".k.k.k..kk.kk.",
      ".kk.kk..k.k.k.",
      "..kk..kkk.k.k.",
      "..k.kk..k.kkk.",
      "..k....k..kk..",
      "...kkkk..k....",
      "......kkk.....",
      "..............",
    ],
  },
  "Y Combinator": {
    tile: "#ff6600",
    fill: { w: "#ffffff" },
    rows: [
      "..............",
      "..............",
      "..............",
      "...ww....ww...",
      "...ww....ww...",
      "....ww..ww....",
      "....ww..ww....",
      ".....wwww.....",
      "......ww......",
      "......ww......",
      "......ww......",
      "......ww......",
      "..............",
      "..............",
    ],
  },
} satisfies Record<string, Art>;

export type PlaceName = keyof typeof ICONS;

export function PlaceIcon({ name, className }: { name: PlaceName; className?: string }) {
  const art: Art = ICONS[name];
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="14" height="14" fill={art.tile} />
      <g transform="translate(1 1)">
        {Object.entries(art.fill).map(([char, colour]) => (
          <path key={char} d={pixelPath(art.rows, char)} fill={colour} />
        ))}
      </g>
      <path d={pixelPath(OUTLINE)} fill="#1b1830" />
    </svg>
  );
}
