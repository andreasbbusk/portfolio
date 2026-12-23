import type { CSSProperties } from "react";
import { Drawing } from "../drawing";
import { STORIES } from "../stories";

const BACKGROUND = "#f5b5c5";
const GREENS = ["#0b3b30", "#2c6b59", "#17493c", "#417f6c"];
const COLUMNS = [130, 600, 1080];
/** Each story's place, top to bottom, at each column. */
const PLACES = [
  [0, 2, 0],
  [3, 0, 1],
  [1, 3, 2],
  [2, 1, 3],
];

const placeY = (place: number) => 485 + place * 92;

const ribbonPath = (places: number[]) =>
  `M-1200 ${placeY(places[0])}H${COLUMNS[0]}` +
  places
    .slice(1)
    .map((place, index) => {
      const middle = (COLUMNS[index] + COLUMNS[index + 1]) / 2;
      return `C${middle} ${placeY(places[index])} ${middle} ${placeY(place)} ${COLUMNS[index + 1]} ${placeY(place)}`;
    })
    .join("") +
  "H2800";

/** One ribbon per project, in the green of the projects. */
export function OpeningScene() {
  return (
    <Drawing focus={1210} zoom={0.68}>
      {STORIES.map((story, index) => {
        const line = {
          d: ribbonPath(PLACES[index]),
          pathLength: 1,
          strokeDasharray: 1,
          fill: "none",
          className: "motion-safe:animate-[draw_1.3s_cubic-bezier(0.65,0,0.35,1)_both]",
          style: { animationDelay: `${index * 0.12}s` } as CSSProperties,
        };
        return (
          <a key={story.id} href={`#${story.id}`} className="group outline-none">
            <path {...line} stroke={BACKGROUND} strokeWidth={82} />
            <path {...line} stroke={GREENS[index]} strokeWidth={68} />
            <text
              x={1110}
              y={placeY(PLACES[index][2]) + 13}
              fill="#fff"
              fontSize={38}
              fontWeight={600}
              letterSpacing={-1}
              className="underline-offset-8 group-hover:underline group-focus-visible:underline motion-safe:animate-[load-in_0.4s_1.2s_both]"
            >
              {story.name}
            </text>
          </a>
        );
      })}
    </Drawing>
  );
}
