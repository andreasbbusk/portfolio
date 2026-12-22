export type StoryId = "atlas" | "first-look" | "dashboards" | "agents";

export type Story = {
  id: StoryId;
  name: string;
  question: string;
  /** One line under the question. The rest belongs in the bar's details. */
  line: string;
  details: string;
  tags: string[];
  background: string;
  /** What the arrows in the bar step through. */
  steps: string[];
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

/** Sample data: search words, and which two neighbours swap places each week. */
export const WORDS = [
  "rye bread",
  "sourdough",
  "cinnamon buns",
  "cardamom",
  "croissant",
  "oat rolls",
  "focaccia",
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
    steps: ["Normal server", "Slow server"],
    firstStep: 0,
  },
  {
    id: "dashboards",
    name: "Dashboards",
    question: "Which row should you care about?",
    line: "Dashboards, the work I’ve done the most.",
    details:
      "Tables, filters and charts for people who use them all day. The job is to make one row stand out when it matters and stay quiet when it doesn’t. These numbers are samples.",
    tags: ["React", "TanStack Table", "Next.js"],
    background: "#0b3b30",
    steps: WORDS,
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
    steps: CHANGES.map((change) => change.title),
    firstStep: 2,
  },
];
