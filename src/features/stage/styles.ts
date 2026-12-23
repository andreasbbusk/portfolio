/** Every control gives a little when pressed. */
export const PRESS =
  "transition-[background-color,scale] duration-150 ease-snap active:scale-[0.97]";

export const BUTTON = `inline-flex h-12 items-center rounded-xl bg-ink px-5 text-base font-semibold text-white hover:bg-deep-hover ${PRESS}`;

export const HEADING =
  "text-[clamp(2.6rem,min(6vw,11svh),6.5rem)] leading-none font-semibold tracking-[-0.03em] text-balance";

/** Opens a section further down a page. */
export const TITLE =
  "text-[clamp(2.25rem,min(4.2vw,9svh),4.5rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance";

export const LEAD =
  "mt-5 text-[clamp(1.125rem,1.55vw,1.5rem)] leading-[1.4] tracking-[-0.005em] text-pretty";

/**
 * On wide screens the objects stand in a picture twice as wide as it is high. It fills the
 * screen's height until the outer objects reach its sides. On upright screens it is a plain box.
 */
export const TABLE =
  "landscape:absolute landscape:left-1/2 landscape:aspect-2/1 landscape:w-[max(100vw,min(200svh,131vw))] landscape:-translate-x-1/2";

/** The deep card that holds what a project shows. */
export const PANEL =
  "mx-[1.6vw] overflow-clip rounded-[clamp(1.5rem,2.6vw,3rem)] bg-deep text-white max-sm:mx-2";
