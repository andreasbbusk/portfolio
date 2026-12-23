/** Every control gives a little when pressed. */
export const PRESS =
  "transition-[background-color,scale] duration-150 ease-snap active:scale-[0.97]";

export const BUTTON = `inline-flex h-12 items-center rounded-xl bg-white px-5 text-base font-semibold text-ink hover:bg-picked ${PRESS}`;

export const HEADING =
  "max-w-[19ch] text-[clamp(2.6rem,6.4vw,7.5rem)] leading-[0.98] font-[560] tracking-[-0.045em] text-balance";
