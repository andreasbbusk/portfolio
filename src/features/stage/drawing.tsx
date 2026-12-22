import type { CSSProperties, ReactNode } from "react";

export const INK = "#19211e";
/** What is picked is always this yellow. */
export const PICKED = "#ffd34d";

/**
 * Every picture is drawn in the same 1600 x 900 space, with the top 400 kept
 * clear for text. Upright screens show it at `zoom`, as measured on a 390 x 780 phone,
 * with `focus` (an x value) in the middle.
 */
export function Drawing({
  children,
  focus,
  zoom,
}: {
  children: ReactNode;
  focus: number;
  zoom: number;
}) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      style={{ "--focus": focus, "--zoom": zoom } as CSSProperties}
      className="absolute inset-0 size-full portrait:inset-auto portrait:bottom-24 portrait:[--unit:calc(var(--zoom)*min(100vw,50svh)/390)] portrait:left-[calc(50%-var(--focus)*var(--unit))] portrait:h-auto portrait:w-[calc(1600*var(--unit))] portrait:max-w-none portrait:overflow-visible"
    >
      {children}
    </svg>
  );
}
