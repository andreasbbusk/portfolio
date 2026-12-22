import type { ReactNode } from "react";
import { Drawing, PICKED } from "../drawing";
import { WORLDS } from "../stories";
import type { SceneProps } from ".";

const SUN = { x: 440, y: 625, radius: 165 };

/** Flat planets around 0,0 with a radius of 210, in the order of WORLDS. */
const PLANETS: { color: string; marks: ReactNode; isRinged?: boolean }[] = [
  {
    color: "#4b9be0",
    marks: (
      <g fill="#7cc98d">
        <path d="M-230-120C-150-190-40-190-10-130S-60-50-90-20-60 60-110 70-190-10-230 0Z" />
        <path d="M30-10C80-60 190-50 230-20V120C170 150 130 110 110 160S40 150 50 90 0 40 30-10Z" />
      </g>
    ),
  },
  {
    color: "#e2734a",
    marks: (
      <>
        <path d="M-230 20C-140-30-40 40 40 0S170-40 230-10V70C130 50 70 110-30 90S-170 110-230 90Z" fill="#b94d2d" />
        <ellipse cy={-206} rx={95} ry={32} fill="#fff" />
      </>
    ),
  },
  {
    color: "#f3e6d0",
    marks: (
      <path
        d="M-220-90C-90-150 40-40 220-60M-210-70C-60 20 60 60 130 200M-160 170C-60 60 40-20 90-210M-60-220C-90-90-30 60-110 210M-220 60C-120 90 60 10 220 90"
        fill="none"
        stroke="#c0704a"
        strokeWidth={6}
      />
    ),
  },
  {
    color: "#efc274",
    marks: (
      <g fill="#d99f4c">
        <rect x={-230} y={-110} width={460} height={42} />
        <rect x={-230} y={60} width={460} height={62} />
      </g>
    ),
    isRinged: true,
  },
  {
    color: "#6f9bff",
    marks: (
      <>
        <rect x={-230} y={-60} width={460} height={34} fill="#8db2ff" />
        <ellipse cx={-50} cy={60} rx={62} ry={26} fill="#4d74dc" />
      </>
    ),
  },
];

const formatSunlight = (distance: number) =>
  `${(100 / distance ** 2).toLocaleString("en", { maximumSignificantDigits: 2 })}%`;

export function AtlasScene({ step }: SceneProps) {
  const world = WORLDS[step];
  const planet = PLANETS[step];
  const ring = <ellipse rx={320} ry={70} fill="none" stroke="#f7e3b8" strokeWidth={30} />;

  return (
    <Drawing focus={795} zoom={0.345}>
      <circle
        cx={SUN.x}
        cy={SUN.y}
        r={SUN.radius}
        fill={PICKED}
        className="transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{
          transformOrigin: `${SUN.x}px ${SUN.y}px`,
          transform: `scale(${1 / world.distance})`,
        }}
      />
      <g fill="#fff" className="text-[24px] portrait:text-[38px]">
        <text x={SUN.x} y={845} textAnchor="middle">
          The Sun from {world.name}
        </text>
        <text x={640} y={640} fontWeight={600} letterSpacing={-4} className="text-[88px]">
          {formatSunlight(world.distance)}
        </text>
        <text x={644} y={690}>
          of Earth’s
          <tspan x={644} dy="1.2em">
            sunlight
          </tspan>
        </text>
      </g>
      <g key={world.name} transform={`translate(1150 625)${planet.isRinged ? " rotate(-16) scale(.78)" : ""}`}>
        <clipPath id="planet">
          <circle r={210} />
        </clipPath>
        <g className="animate-in duration-300 fade-in motion-reduce:animate-none">
          {planet.isRinged && ring}
          <g clipPath="url(#planet)">
            <circle r={210} fill={planet.color} />
            {planet.marks}
            {/* The side that faces away from the Sun. */}
            <path d="M40-230A340 340 0 0 1 40 230H230V-230Z" fill="#1b2a6b" fillOpacity={0.3} />
          </g>
          {planet.isRinged && (
            <>
              <clipPath id="ring-front">
                <rect x={-400} width={800} height={120} />
              </clipPath>
              <g clipPath="url(#ring-front)">{ring}</g>
            </>
          )}
        </g>
      </g>
    </Drawing>
  );
}
