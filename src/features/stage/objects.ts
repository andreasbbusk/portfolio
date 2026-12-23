import type { StoryId } from "./stories";

/** Every object is drawn in a frame this big, in pixels, with its foot in the same spot. */
export const FRAME = { width: 1080, height: 1140 };
export const FOOT = { x: 44.35, y: 77.9 };

/** On the front page: the middle of the foot, and the space from one side to the other, in percent of the table. */
export const PLACES: Record<StoryId, { left: number; width: number; foot: number }> = {
  "engredo-hub": { left: 14.5, width: 18.5, foot: 23.2 },
  agents: { left: 31.5, width: 18.5, foot: 40.5 },
  "first-look": { left: 49.5, width: 18, foot: 58.9 },
  atlas: { left: 66.2, width: 21, foot: 76.5 },
};

type Layer = {
  /** A picture, or a slice of a disc in the given colour. */
  src?: string;
  slice?: string;
  /** Left, top, width and height in the frame, in pixels. */
  box: [number, number, number, number];
  /** What it does when the object is awake, and the point it turns around. The browser moves it without redrawing it. */
  moves?: Keyframe[];
  origin?: string;
};

/** From 0 to 1 between two moments, soft at both ends. */
function ease(time: number, from: number, to: number) {
  const share = Math.min(1, Math.max(0, (time - from) / (to - from)));
  return share * share * (3 - 2 * share);
}

/** The stamp's way: up, over to the form, down, and back. The shadow stays on the table. */
function hop(isShadow: boolean): Keyframe[] {
  return Array.from({ length: 31 }, (_, index) => {
    const time = index / 30;
    const over = ease(time, 0.08, 0.36) - ease(time, 0.62, 0.95);
    const up =
      ease(time, 0, 0.22) - ease(time, 0.32, 0.46) + ease(time, 0.54, 0.7) - ease(time, 0.82, 1);
    const y = over * 11.4 - (isShadow ? 0 : up * 18.3);
    return {
      // The form is closer, so the stamp is larger there.
      transform: `translate(${(over * 15.8).toFixed(2)}%, ${y.toFixed(2)}%) scale(${(1 + over * 0.163).toFixed(3)})`,
      ...(isShadow && { opacity: 1 - up * 0.45 }),
    };
  });
}

const FOOT_POINT = `${FOOT.x}% ${FOOT.y}%`;
const turn = (from: number, to: number) =>
  [from, to].map((angle) => ({
    transform: `rotate(${angle}deg)`,
    easing: "cubic-bezier(0.4, 0, 0.3, 1)",
  }));
const DIAL = { origin: "45.84% 53.5%" };
const SLICE: Layer = { slice: "#d29a3c", box: [367, 482, 256, 256], ...DIAL };

/** What each object is made of, from back to front, and how long its movement takes. */
export const OBJECTS: Record<StoryId | "about", { duration: number; layers: Layer[] }> = {
  // A bottle that opens.
  "engredo-hub": {
    duration: 420,
    layers: [
      { src: "bottle", box: [128, 299, 916, 743] },
      {
        src: "cap",
        box: [303, 210, 391, 165],
        origin: "45.8% 30.8%",
        moves: [
          { transform: "translateY(0%) rotate(0deg)", easing: "cubic-bezier(0.4, 0, 0.3, 1)" },
          { transform: "translateY(-10.9%) rotate(6deg)" },
        ],
      },
    ],
  },
  // A stamp that approves a form.
  agents: {
    duration: 1000,
    layers: [
      { src: "paper", box: [325, 953, 641, 163] },
      {
        src: "tick",
        box: [327, 962, 637, 152],
        moves: [{ opacity: 0 }, { opacity: 0, offset: 0.49 }, { opacity: 1, offset: 0.5 }, { opacity: 1 }],
      },
      { src: "stamp-shadow", box: [101, 712, 906, 286], origin: FOOT_POINT, moves: hop(true) },
      { src: "stamp", box: [217, 322, 522, 635], origin: FOOT_POINT, moves: hop(false) },
    ],
  },
  // A stopwatch that runs. Three equal slices fan out into the time that has passed.
  "first-look": {
    duration: 620,
    layers: [
      { src: "stopwatch", box: [79, 215, 952, 726] },
      SLICE,
      { ...SLICE, moves: turn(0, 90) },
      { ...SLICE, moves: turn(0, 180) },
      { src: "hand", box: [474, 384, 45, 279], ...DIAL, moves: turn(119, 299) },
    ],
  },
  // A planet that tips over.
  atlas: {
    duration: 560,
    layers: [
      { src: "stand", box: [54, 542, 997, 498] },
      {
        src: "planet",
        box: [58, 270, 875, 463],
        origin: "45.4% 44%",
        moves: [
          { transform: "rotate(-14.3deg)", easing: "cubic-bezier(0.4, 0, 0.3, 1)" },
          { transform: "rotate(14.3deg)" },
        ],
      },
    ],
  },
  // A dumbbell with fried eggs for weights.
  about: { duration: 0, layers: [{ src: "eggs", box: [0, 0, 1080, 1140] }] },
};
