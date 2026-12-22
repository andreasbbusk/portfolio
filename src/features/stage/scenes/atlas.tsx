"use client";

import { useEffect, useRef } from "react";
import { useHydratedReducedMotion } from "@/utils/use-reduced-motion";
import { Drawing, globePath, INK } from "../drawing";
import { WORLDS } from "../stories";

const GLOBE = { x: 900, y: 620, radius: 250 };
const STARS = Array.from({ length: 140 }, (_, i) => ({
  x: (i * 7919) % 1600,
  y: (i * i * 37 + i * 131) % 900,
  r: 0.7 + (i % 5) * 0.3,
}));

export function AtlasPicture({ step }: { step: number }) {
  const world = WORLDS[step];
  const size = GLOBE.radius / world.radius;

  return (
    <Drawing focus={GLOBE.x} zoom={0.56}>
      <g fill="#fff" opacity={0.6}>
        {STARS.map((star) => (
          <circle key={star.x} cx={star.x} cy={star.y} r={star.r} />
        ))}
      </g>
      <image
        key={world.name}
        href={`/images/stage/${world.name.toLowerCase()}.webp`}
        x={GLOBE.x - size / 2}
        y={GLOBE.y - size / 2}
        width={size}
        height={size}
        className="animate-in fade-in duration-500"
      />
    </Drawing>
  );
}

function formatSunlight(distance: number) {
  const percent = 100 / distance ** 2;
  return `${percent.toLocaleString("en", { maximumSignificantDigits: 2 })}%`;
}

export function AtlasWorkings({
  step,
  isActive,
}: {
  step: number;
  isActive: boolean;
}) {
  const world = WORLDS[step];
  const gridRef = useRef<SVGPathElement>(null);
  const isStill = useHydratedReducedMotion();
  const { tilt } = world;

  useEffect(() => {
    if (!isActive || isStill) return;
    let frame = requestAnimationFrame(function turn(time) {
      const grid = globePath(GLOBE, { tilt, turn: (time / 180) % 360, step: 15 });
      gridRef.current?.setAttribute("d", grid);
      frame = requestAnimationFrame(turn);
    });
    return () => cancelAnimationFrame(frame);
  }, [isActive, isStill, tilt]);

  return (
    <Drawing focus={GLOBE.x} zoom={0.56}>
      <g fill="none" stroke={INK}>
        <path
          ref={gridRef}
          d={globePath(GLOBE, { tilt, turn: 0, step: 15 })}
          strokeOpacity={0.35}
          strokeWidth={1.3}
        />
        {world.name === "Saturn" && (
          <g transform={`rotate(-20 ${GLOBE.x} ${GLOBE.y})`} strokeWidth={1.6}>
            {[1.35, 1.9, 2.33].map((ring) => (
              <ellipse
                key={ring}
                cx={GLOBE.x}
                cy={GLOBE.y}
                rx={GLOBE.radius * ring}
                ry={GLOBE.radius * ring * 0.36}
              />
            ))}
          </g>
        )}
        <circle cx={GLOBE.x} cy={GLOBE.y} r={GLOBE.radius} strokeWidth={3} />
      </g>
      <circle
        cx={GLOBE.x}
        cy={GLOBE.y}
        r={GLOBE.radius}
        fill="#ffb000"
        className="transition-transform duration-500 ease-out"
        style={{
          transformOrigin: `${GLOBE.x}px ${GLOBE.y}px`,
          transform: `scale(${1 / world.distance})`,
        }}
      />
      <g fill={INK} className="max-sm:hidden">
        <text x={1215} y={640} fontSize={96} fontWeight={600} letterSpacing={-5}>
          {formatSunlight(world.distance)}
        </text>
        <text x={1220} y={680} fontSize={24}>
          of Earth’s sunlight
        </text>
      </g>
      <text
        x={945}
        y={300}
        fill={INK}
        fontSize={34}
        fontWeight={600}
        className="sm:hidden"
      >
        {formatSunlight(world.distance)}
        <tspan fontSize={24} fontWeight={400}>
          {" "}
          sunlight
        </tspan>
      </text>
    </Drawing>
  );
}
