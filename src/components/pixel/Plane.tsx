import { pixelPath } from "./pixelPath";

// Top view, nose to the right. Each "#" is one unit.
const ART = [
  ".....##....",
  ".....##....",
  "......##...",
  "#.....##...",
  "##....###..",
  "###########",
  "##....###..",
  "#.....##...",
  "......##...",
  ".....##....",
  ".....##....",
];

const D = pixelPath(ART);

export function Plane({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 11 11"
      width="1em"
      height="1em"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <path d={D} />
    </svg>
  );
}
