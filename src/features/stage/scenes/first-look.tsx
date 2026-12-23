import { useInView } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Drawing, INK, PICKED } from "../drawing";
import type { SceneProps } from ".";

/** Seconds in the replay are 1.6 times as long as real ones, so the eye can follow. */
const PLAYBACK = 1.6;
const SLOWER = 1;

const BREADS = [
  { x: 240, at: 1.6 },
  { x: 595, at: 1.7 },
  { x: 950, at: 1.7 },
];

/** Fades its children in, with a time tag, when the replay reaches `at`. The replay waits until the picture is on screen. */
function Appears({
  at,
  tag,
  isActive,
  children,
}: {
  at: number;
  /** The top right corner of the time tag. */
  tag: { x: number; y: number };
  isActive: boolean;
  children: ReactNode;
}) {
  return (
    <g
      className={cn(
        "motion-safe:animate-[load-in_0.25s_both]",
        !isActive && "[animation-play-state:paused]!",
      )}
      style={{ animationDelay: `${at * PLAYBACK}s` } as CSSProperties}
    >
      {children}
      <g transform={`translate(${tag.x} ${tag.y})`}>
        <rect x={-92} width={92} height={42} rx={8} fill={INK} />
        <text x={-46} y={30} textAnchor="middle" fill={PICKED} fontSize={25} fontWeight={650}>
          {at.toFixed(1)} s
        </text>
      </g>
    </g>
  );
}

export function FirstLookScene({ step }: SceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isActive = useInView(ref, { amount: 0.4 });
  return (
    <div ref={ref}>
      <Drawing focus={525} zoom={0.55} bottom={1000}>
        <g transform="translate(40 0)">
          <rect x={190} y={400} width={1140} height={600} rx={14} fill="#fff" />
          <g key={`${step}-${isActive}`} fill="#2a1712">
            <Appears at={0.2} tag={{ x: 510, y: 453 }} isActive={isActive}>
              <text x={240} y={482} fontSize={24} fontWeight={700}>
                Rundstykker
              </text>
            </Appears>
            <Appears at={1.3} tag={{ x: 1280, y: 558 }} isActive={isActive}>
              <text x={240} y={600} fontSize={78} fontWeight={640} letterSpacing={-3}>
                Baked at five, gone by nine
              </text>
            </Appears>
            {BREADS.map((bread, index) => (
              <Appears
                key={bread.x}
                at={bread.at + step * SLOWER}
                tag={{ x: bread.x + 314, y: 676 }}
                isActive={isActive}
              >
                <g transform={`translate(${bread.x} 660)`}>
                  <rect
                    width={330}
                    height={290}
                    rx={10}
                    fill={["#ebc98a", "#b7cbb2", "#ddb8a2"][index]}
                  />
                  <g transform="translate(0 28)">{LOAVES[index]}</g>
                </g>
              </Appears>
            ))}
          </g>
        </g>
      </Drawing>
    </div>
  );
}

const LOAVES = [
  <g key="rye">
    <ellipse cx={165} cy={130} rx={112} ry={70} fill="#a4541d" />
    <path
      d="M95 102q30 34 22 70M150 74q32 44 22 112M206 82q26 38 14 88"
      stroke="#f6dcae"
      strokeWidth={13}
      fill="none"
      strokeLinecap="round"
    />
  </g>,
  <g key="croissant">
    <path
      d="M60 165q0-104 105-104t105 104q0 34-34 34-26 0-34-30-37 26-74 0-8 30-34 30-34 0-34-34z"
      fill="#e39a3b"
    />
    <path
      d="M116 77q8 44-12 88M214 77q-8 44 12 88M165 63v112"
      stroke="#9c5417"
      strokeWidth={8}
      fill="none"
    />
  </g>,
  <g key="bun">
    <circle cx={165} cy={130} r={82} fill="#7a3b16" />
    <path
      d="M113 130a52 52 0 1 1 52 52a36 36 0 1 1-20-66"
      stroke="#fff3df"
      strokeWidth={13}
      fill="none"
      strokeLinecap="round"
    />
  </g>,
];
