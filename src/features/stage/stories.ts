export type StoryId = "atlas" | "first-look" | "engredo" | "agents";

export type Story = {
  id: StoryId;
  name: string;
  question: string;
  /** One line under the question. */
  line: string;
  /** Shown below the picture. */
  details: string;
  tags: string[];
  background: string;
  /** What the arrows in the bar step through, for stories that have them. */
  steps?: string[];
  firstStep: number;
};

/** Mean distance from the Sun in AU. Sunlight falls with the square of it. */
export const WORLDS = [
  { name: "Earth", distance: 1, radius: 0.406, tilt: 20 },
  { name: "Mars", distance: 1.524, radius: 0.406, tilt: 38 },
  { name: "Europa", distance: 5.203, radius: 0.32, tilt: 8 },
  { name: "Saturn", distance: 9.58, radius: 0.219, tilt: 18 },
  { name: "Neptune", distance: 30.07, radius: 0.406, tilt: 12 },
];

/** Sample data: raw batches, and which products each one went into. */
export const LOTS = [
  { name: "Magnesium", products: [0] },
  { name: "Collagen", products: [1, 2] },
  { name: "Vitamin C", products: [0, 2] },
  { name: "Glass jars", products: [1] },
  { name: "Zinc", products: [2] },
];

export const PRODUCTS = ["Night capsules", "Joint powder", "Daily mix"];

/** Sample data: who received what. `product` points into PRODUCTS. */
export const DELIVERIES = [
  { customer: "Pharmacy", product: 1, amount: 240 },
  { customer: "Web shop", product: 0, amount: 600 },
  { customer: "Gym chain", product: 2, amount: 180 },
  { customer: "Health store", product: 1, amount: 96 },
  { customer: "Clinic", product: 2, amount: 48 },
  { customer: "Hotel", product: 0, amount: 120 },
  { customer: "Supermarket", product: 2, amount: 960 },
];

/** The pull requests that rebuilt this site: title and lines changed. */
export const CHANGES = [
  { title: "Upgrade every package", lines: 1087 },
  { title: "Show the page before JavaScript", lines: 688 },
  { title: "Radix out, UI SDK in", lines: 1291 },
  { title: "ESLint out, Oxlint in", lines: 768 },
  { title: "Trim the agent instructions", lines: 927 },
  { title: "Shrink the CV", lines: 4 },
  { title: "Remove dead code", lines: 429 },
  { title: "Fix metadata and focus", lines: 178 },
  { title: "Open new pages at the top", lines: 120 },
  { title: "Rewrite the copy", lines: 33 },
  { title: "Remove an old case", lines: 105 },
  { title: "Improve search results", lines: 257 },
];

export const STORIES: Story[] = [
  {
    id: "atlas",
    name: "Atlas",
    question: "Why are there oceans where sunlight barely reaches?",
    line: "Atlas, a journey through the solar system.",
    details:
      "Every planet is drawn live in the browser with WebGPU. The yellow disc is the share of Earth’s sunlight that reaches each world. Europa gets almost none, yet it has an ocean under its ice, kept warm by Jupiter’s pull.",
    tags: ["WebGPU", "Vue", "TypeScript"],
    background: "#05070d",
    steps: WORLDS.map((world) => world.name),
    firstStep: 2,
  },
  {
    id: "first-look",
    name: "First Look",
    question: "Why does this page feel slow?",
    line: "First Look, a tool that replays how a page loads.",
    details:
      "It shows what appears, in which order, and what each part waited for. On my last portfolio it found a headline that stayed hidden for 1.9 seconds. I’m still building it. The bakery is made up.",
    tags: ["React", "Node", "TypeScript"],
    background: "#c63a1e",
    firstStep: 0,
  },
  {
    id: "engredo",
    name: "Engredo Hub",
    question: "One bad batch. Who received it?",
    line: "Engredo Hub, the app I’ve put the most work into.",
    details:
      "It runs stock, production and shipping in one place. Every delivery stays tied to the raw batches it was made from, so a recall starts with one search. The batches and customers here are made up.",
    tags: ["React", "TanStack", "Postgres"],
    background: "#0b3b30",
    steps: LOTS.map((lot) => lot.name),
    firstStep: 1,
  },
  {
    id: "agents",
    name: "Agents",
    question: "Agents write code with me. Checks decide if it ships.",
    line: "Twelve pull requests that rebuilt this site.",
    details:
      "Each layer is one real pull request, and a thicker layer changed more lines. Coding agents did much of the typing. Every change was built and tested on its own before it was merged.",
    tags: ["Claude Code", "GitHub", "Playwright"],
    background: "#2a1420",
    firstStep: 2,
  },
];
