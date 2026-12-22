import type { CSSProperties, ReactNode } from "react";

export const INK = "#19211e";
export const PAPER = "#e7e9e7";

/**
 * Both sides of the line draw in the same 1600 x 900 space, so they match at the line.
 * Upright screens show the same drawing larger, with `focus` (an x value) on the line.
 */
export function Drawing({
  children,
  focus = 900,
  zoom = 0.5,
}: {
  children: ReactNode;
  focus?: number;
  zoom?: number;
}) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      style={{ "--focus": focus, "--zoom": zoom } as CSSProperties}
      className="absolute inset-0 size-full portrait:inset-auto portrait:bottom-16 portrait:left-[calc(58vw-var(--focus)*var(--zoom)*1px)] portrait:h-auto portrait:w-[calc(var(--zoom)*1600px)] portrait:max-w-none portrait:overflow-visible"
    >
      {children}
    </svg>
  );
}

const RADIANS = Math.PI / 180;

/** The near side of a globe's grid as one SVG path. Angles are in degrees. */
export function globePath(
  centre: { x: number; y: number; radius: number },
  { tilt, turn, step }: { tilt: number; turn: number; step: number },
) {
  const cos = Math.cos(tilt * RADIANS);
  const sin = Math.sin(tilt * RADIANS);
  let path = "";

  const trace = (pointAt: (angle: number) => [lat: number, lon: number]) => {
    let isDrawing = false;
    for (let angle = -180; angle <= 180; angle += 4) {
      const [lat, lon] = pointAt(angle);
      const a = lat * RADIANS;
      const b = (lon + turn) * RADIANS;
      const depth = Math.cos(a) * Math.cos(b);
      const x = centre.x + Math.cos(a) * Math.sin(b) * centre.radius;
      const y = centre.y - (Math.sin(a) * cos - depth * sin) * centre.radius;
      const isNear = depth * cos + Math.sin(a) * sin > 0;
      if (isNear) path += `${isDrawing ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
      isDrawing = isNear;
    }
  };

  for (let lat = step - 90; lat < 90; lat += step) trace((angle) => [lat, angle]);
  for (let lon = 0; lon < 360; lon += step) trace((angle) => [angle / 2, lon]);
  return path;
}
