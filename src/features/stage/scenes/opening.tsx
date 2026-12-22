import Image from "next/image";
import { globePath, INK } from "../drawing";

/** Traced from the horizon in sunrise.webp. */
const EARTH = { x: 812, y: 1932, radius: 1330 };
const GRID = globePath(EARTH, { tilt: -62, turn: 0, step: 5 });

export function OpeningPicture() {
  return (
    <Image
      src="/images/stage/sunrise.webp"
      alt="The Sun rising over the night side of Earth, with green aurora along the horizon"
      fill
      preload
      sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
      className="object-cover object-bottom"
    />
  );
}

export function OpeningWorkings() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 size-full"
    >
      <g fill="none" stroke={INK}>
        <path d={GRID} strokeOpacity={0.35} />
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.radius} strokeWidth={3} />
        <circle cx={725} cy={419} r={24} strokeWidth={3} />
      </g>
    </svg>
  );
}
