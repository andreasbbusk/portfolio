import { cn } from "@/utils/cn";
import { Drawing, INK } from "../drawing";
import { WORDS } from "../stories";

const SWAPS = [[4, 1], [2], [5, 3], [3], [0, 4], [2, 5], [1], [4], [1, 3], [0], [5, 2], [3]];
const CLICKS = [4210, 2980, 2440, 1890, 1530, 1120, 760];
const RIBBONS = ["#a9dcc6", "#8fd0b5", "#5fae93", "#d7efe3", "#3f8c74", "#a9dcc6", "#74bda3"];

/** For each word, its rank (0 is the top) in each of the 13 weeks. */
const RANKS = (() => {
  const order = [5, 1, 2, 6, 3, 0, 4];
  const weeks = [[...order]];
  for (const swaps of SWAPS) {
    for (const i of swaps) [order[i], order[i + 1]] = [order[i + 1], order[i]];
    weeks.push([...order]);
  }
  return WORDS.map((_, word) => weeks.map((week) => week.indexOf(word)));
})();

const weekX = (week: number) => 110 + week * 115;
const rankY = (rank: number) => 470 + rank * 62;

const ribbonPath = (ranks: number[]) =>
  `M-60 ${rankY(ranks[0])}H${weekX(0)}` +
  ranks
    .slice(1)
    .map((rank, week) => {
      const middle = weekX(week) + 57;
      return `C${middle} ${rankY(ranks[week])} ${middle} ${rankY(rank)} ${weekX(week + 1)} ${rankY(rank)}`;
    })
    .join("") +
  "h160";

/** The chosen word goes last, so its ribbon lies on top. */
const drawOrder = (step: number) => [
  ...WORDS.keys().filter((word) => word !== step),
  step,
];

type SceneProps = { step: number; onPick: (step: number) => void };

export function DashboardsPicture({ step, onPick }: SceneProps) {
  return (
    <Drawing focus={860} zoom={0.62}>
      {drawOrder(step).map((word) => (
        <g key={word} onClick={() => onPick(word)} className="cursor-pointer" fill="none">
          <path d={ribbonPath(RANKS[word])} stroke="#0b3b30" strokeWidth={50} />
          <path
            d={ribbonPath(RANKS[word])}
            stroke={word === step ? "#ffd34d" : RIBBONS[word]}
            strokeWidth={37}
            className="transition-[stroke] duration-300"
          />
        </g>
      ))}
    </Drawing>
  );
}

export function DashboardsWorkings({ step, onPick }: SceneProps) {
  return (
    <Drawing focus={860} zoom={0.62}>
      <g fontSize={26} textAnchor="middle" fill={INK} className="tabular-nums">
        {drawOrder(step).map((word) => (
          <g
            key={word}
            onClick={() => onPick(word)}
            className={cn("cursor-pointer transition-opacity duration-300", word !== step && "opacity-45")}
          >
            {RANKS[word].map((rank, week) => (
              <g key={weekX(week)} transform={`translate(${weekX(week)} ${rankY(rank)})`}>
                <rect x={-50} y={-22} width={100} height={44} rx={9} fill={word === step ? INK : "transparent"} />
                <text y={9} fill={word === step ? "#ffd34d" : INK} fontWeight={word === step ? 700 : 450}>
                  {CLICKS[rank] + ((word * 37 + week * 53) % 90)}
                </text>
              </g>
            ))}
          </g>
        ))}
      </g>
    </Drawing>
  );
}
