import type { StoryId } from "./stories";

/** Every small picture is cut from one of the whole table, this wide, and is this high. In pixels. */
export const TABLE_WIDTH = 2880;
export const HEIGHT = 763;

/** The size of a close-up. */
export const NEAR = { width: 1080, height: 1140 };

type TableObject = {
  width: number;
  /** Its place on the front page's table and the middle of its foot, in percent. */
  left: number;
  foot: number;
  /** How long it takes to do its thing. */
  duration: number;
};

/** The thing that stands for each project. */
export const OBJECTS: Record<StoryId, TableObject> = {
  // A bottle that opens.
  "engredo-hub": { width: 533, left: 14.5, foot: 23.2, duration: 480 },
  // A stamp that approves a form.
  agents: { width: 533, left: 31.5, foot: 40.5, duration: 900 },
  // A stopwatch that runs.
  "first-look": { width: 518, left: 49.5, foot: 58.9, duration: 560 },
  // A planet that tips over.
  atlas: { width: 605, left: 66.2, foot: 76.5, duration: 520 },
};
