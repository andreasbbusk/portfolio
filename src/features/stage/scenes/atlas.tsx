import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { DEEP, Drawing, PICKED } from "../drawing";
import { WORLDS } from "../stories";
import type { SceneProps } from ".";

const SUN = { x: 400, y: 625, radius: 130 };

/** Flat planets around 0,0 with a radius of 210, in the order of WORLDS. */
const PLANETS: { color: string; marks: ReactNode; isRinged?: boolean }[] = [
  {
    color: "#f3dfb0",
    marks: (
      <path
        d="M-230-130C-120-60 60-190 230-110V-60C70-130-80-10-230-70ZM-230-10C-60 70 60-70 230 0V70C80 0-90 130-230 60ZM-230 120C-80 190 80 60 230 130V170C80 120-60 230-230 170Z"
        fill="#dcae68"
      />
    ),
  },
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
    color: "#efc274",
    marks: (
      <g fill="#d99f4c">
        <rect x={-230} y={-110} width={460} height={42} />
        <rect x={-230} y={60} width={460} height={62} />
      </g>
    ),
    isRinged: true,
  },
];

const RING = <ellipse rx={320} ry={70} fill="none" stroke="#f7e3b8" strokeWidth={30} />;

export function AtlasScene({ step }: SceneProps) {
  const world = WORLDS[step];

  return (
    <Drawing focus={780} zoom={0.345}>
      <circle
        cx={SUN.x}
        cy={SUN.y}
        r={SUN.radius}
        fill={PICKED}
        className="transition-transform duration-500 ease-glide"
        style={{
          transformOrigin: `${SUN.x}px ${SUN.y}px`,
          transform: `scale(${1 / world.distance})`,
        }}
      />
      <g fill="#fff" className="text-[24px] portrait:text-[38px]">
        <text x={SUN.x} y={870} textAnchor="middle">
          The Sun from {world.name}
        </text>
        <text x={625} y={620} fontWeight={600} letterSpacing={-4} className="text-[88px]">
          {world.temperature.toLocaleString("en").replace("-", "−")} °C
        </text>
        {world.water.map((line, index) => (
          <text key={line} x={629} y={680} dy={`${index * 1.3}em`}>
            {line}
          </text>
        ))}
      </g>
      <g transform="translate(1150 625)">
        <clipPath id="planet">
          <circle r={210} />
        </clipPath>
        <clipPath id="ring-front">
          <rect x={-400} width={800} height={120} />
        </clipPath>
        {PLANETS.map(({ color, marks, isRinged }, index) => (
          <g
            key={color}
            className={cn(
              "transition-[opacity,scale] duration-300 ease-snap",
              index !== step && "scale-[0.94] opacity-0",
            )}
          >
            <g transform={isRinged ? "rotate(-16) scale(.78)" : undefined}>
              {isRinged && RING}
              <g clipPath="url(#planet)">
                <circle r={210} fill={color} />
                {marks}
                {/* The side that faces away from the Sun. */}
                <path d="M40-230A340 340 0 0 1 40 230H230V-230Z" fill={DEEP} fillOpacity={0.35} />
              </g>
              {isRinged && <g clipPath="url(#ring-front)">{RING}</g>}
            </g>
          </g>
        ))}
      </g>
    </Drawing>
  );
}
