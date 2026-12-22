import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Drawing, INK } from "../drawing";

/** Seconds in the replay are 1.6 times as long as real ones, so the eye can follow. */
const PLAYBACK = 1.6;
const SLOWER = 1;

const BREADS = [
  { x: 240, at: 1.6 },
  { x: 595, at: 1.7 },
  { x: 950, at: 1.7 },
];

/** Fades its children in when the replay reaches `at`. The replay waits until the story is on screen. */
function Appears({
  at,
  isActive,
  children,
}: {
  at: number;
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
    </g>
  );
}

type SceneProps = { step: number; isActive: boolean };

export function FirstLookPicture({ step, isActive }: SceneProps) {
  return (
    <Drawing focus={620} zoom={0.55}>
      <rect x={190} y={430} width={1220} height={900} rx={14} fill="#fff" />
      <g key={`${step}-${isActive}`} fill="#2a1712">
        <Appears at={0.2} isActive={isActive}>
          <text x={240} y={482} fontSize={24} fontWeight={700}>
            Rundstykker
          </text>
        </Appears>
        <Appears at={1.3} isActive={isActive}>
          <text x={240} y={600} fontSize={78} fontWeight={640} letterSpacing={-3}>
            Baked at five, gone by nine
          </text>
        </Appears>
        {BREADS.map((bread, index) => (
          <Appears
            key={bread.x}
            at={bread.at + step * SLOWER}
            isActive={isActive}
          >
            <g transform={`translate(${bread.x} 660)`}>
              <rect
                width={330}
                height={420}
                rx={10}
                fill={["#f2c14e", "#2f6f8f", "#f0b9a6"][index]}
              />
              {LOAVES[index]}
            </g>
          </Appears>
        ))}
      </g>
    </Drawing>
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

function Part({
  x,
  y,
  width,
  height,
  color,
  at,
  labelX = x + 20,
  isActive,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  at: number;
  labelX?: number;
  isActive: boolean;
}) {
  const box = { x, y, width, height, rx: 8 };
  return (
    <>
      <rect {...box} fill="none" stroke={INK} strokeOpacity={0.2} strokeWidth={2} />
      <Appears at={at} isActive={isActive}>
        <rect
          {...box}
          fill={color}
          fillOpacity={0.1}
          stroke={color}
          strokeWidth={3}
        />
        <text
          x={labelX}
          y={y + Math.min(height / 2 + 14, 56)}
          fill={color}
          fontSize={40}
          fontWeight={600}
          letterSpacing={-1}
        >
          {at.toFixed(1)} s
        </text>
      </Appears>
    </>
  );
}

export function FirstLookWorkings({ step, isActive }: SceneProps) {
  return (
    <Drawing focus={620} zoom={0.55}>
      <rect
        x={190}
        y={430}
        width={1220}
        height={900}
        rx={14}
        fill="none"
        stroke={INK}
        strokeWidth={3}
      />
      <g key={`${step}-${isActive}`}>
        <g className="max-sm:hidden">
          <Part x={226} y={530} width={1054} height={100} color="#7a2391" at={1.3} labelX={970} isActive={isActive} />
        </g>
        <g className="sm:hidden">
          <Part x={226} y={530} width={1054} height={100} color="#7a2391" at={1.3} labelX={650} isActive={isActive} />
        </g>
        {BREADS.map((bread) => (
          <Part
            key={bread.x}
            x={bread.x}
            y={660}
            width={330}
            height={420}
            color="#1c4ed0"
            at={bread.at + step * SLOWER}
            isActive={isActive}
          />
        ))}
      </g>
    </Drawing>
  );
}
