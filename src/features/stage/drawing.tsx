import type { CSSProperties, ReactNode } from "react";

// The palette lives in globals.css.
export const INK = "var(--color-ink)";
/** The ground of every project. */
export const DEEP = "var(--color-deep)";
/** The one colour for what is picked. */
export const PICKED = "var(--color-picked)";

/** From the ground of the projects (0) to the lightest colour on it (100). */
export const shade = (percent: number) =>
  `color-mix(in oklab, var(--color-pale) ${percent}%, var(--color-deep))`;

/**
 * Every picture is 1600 wide and starts at y 400. Upright screens show it at
 * `zoom`, as measured on a phone 390 wide, with `focus` (an x value) in the middle.
 */
export function Drawing({
  children,
  focus,
  zoom,
  bottom = 900,
}: {
  children: ReactNode;
  focus: number;
  zoom: number;
  bottom?: number;
}) {
  return (
    <svg
      viewBox={`0 400 1600 ${bottom - 400}`}
      style={{ "--focus": focus, "--zoom": zoom } as CSSProperties}
      className="block w-full overflow-visible portrait:ml-[calc(50vw-var(--focus)*var(--unit))] portrait:w-[calc(1600*var(--unit))] portrait:max-w-none portrait:[--unit:calc(var(--zoom)*min(100vw,60svh)/390)]"
    >
      {children}
    </svg>
  );
}
