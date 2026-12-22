export type StoryId = "engredo-hub" | "agents" | "first-look" | "atlas";

export type Story = {
  id: StoryId;
  name: string;
  question: string;
  /** One line under the question. */
  line: string;
  /** Opens the story's own page. */
  details: string;
  points: { title: string; text: string }[];
  source?: { label: string; href: string };
  tags: string[];
  background: string;
  /** What the arrows in the bar step through, for stories that have them. */
  steps?: string[];
  firstStep: number;
};

/** Mean distance from the Sun in AU. Sunlight falls with the square of it. */
export const WORLDS = [
  { name: "Earth", distance: 1 },
  { name: "Mars", distance: 1.524 },
  { name: "Europa", distance: 5.203 },
  { name: "Saturn", distance: 9.58 },
  { name: "Neptune", distance: 30.07 },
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
    id: "engredo-hub",
    name: "Engredo Hub",
    question: "One bad batch. Who received it?",
    line: "Engredo Hub, the app I’ve put the most work into.",
    details:
      "It runs stock, production and shipping in one place. Every delivery stays tied to the raw batches it was made from, so a recall starts with one search. The batches and customers shown here are made up.",
    points: [
      {
        title: "History is never deleted",
        text: "A mistake gets a correction instead. That way every number in stock can be explained later.",
      },
      {
        title: "Quarantine is a lock",
        text: "A batch on hold can’t be used in production until someone releases it.",
      },
      {
        title: "The oldest batch goes first",
        text: "The app suggests what expires soonest. The person on the floor can still choose another.",
      },
    ],
    tags: ["React", "TypeScript", "TanStack", "Postgres"],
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
      "Each layer is one real pull request, and a thicker layer changed more lines. Coding agents did much of the typing.",
    points: [
      {
        title: "One change at a time",
        text: "Every change gets its own pull request, so it can be read, tested and undone alone.",
      },
      {
        title: "Nothing ships on trust",
        text: "Each one was built and opened in a browser before it was merged.",
      },
      {
        title: "I decide what stays",
        text: "Agents suggest and type. I choose the direction, and I throw a lot away.",
      },
    ],
    source: {
      label: "See the pull requests",
      href: "https://github.com/andreasbbusk/portfolio/pulls?q=is%3Apr+is%3Amerged",
    },
    tags: ["Claude Code", "GitHub", "Playwright"],
    background: "#2a1420",
    steps: CHANGES.map((_, index) => `${index + 1} of ${CHANGES.length}`),
    firstStep: 2,
  },
  {
    id: "first-look",
    name: "First Look",
    question: "Why does this page feel slow?",
    line: "First Look, a tool that replays how a page loads.",
    details:
      "It shows what appears, in which order, and what each part waited for. On my last portfolio it found a headline that stayed hidden for 1.9 seconds. I’m still building it, and the bakery is made up.",
    points: [
      {
        title: "It starts with the answer",
        text: "“Your page looked half finished for 784 ms”, and then what the page was waiting for.",
      },
      {
        title: "It checks the cause",
        text: "Hold one request back for a second. Everything that waited for it is late too.",
      },
      {
        title: "It can only read",
        text: "It works on a copy of your page and blocks requests that would change data.",
      },
    ],
    source: {
      label: "See the code",
      href: "https://github.com/andreasbbusk/firstlook",
    },
    tags: ["React", "Node", "TypeScript"],
    background: "#c63a1e",
    firstStep: 0,
  },
  {
    id: "atlas",
    name: "Atlas",
    question: "Why are there oceans where sunlight barely reaches?",
    line: "Atlas, a journey through the solar system.",
    details:
      "Europa gets almost no sunlight, yet it has an ocean under its ice, kept warm by Jupiter’s pull. Atlas takes you there by scrolling, and draws every planet live in the browser.",
    points: [
      {
        title: "One number runs the story",
        text: "Scrolling changes the number, and the number sets the whole picture. So it plays backwards just as well.",
      },
      {
        title: "It keeps up",
        text: "When a frame takes too long to draw, it lowers the resolution instead of stuttering.",
      },
      {
        title: "Nobody is left out",
        text: "Browsers that can’t draw it live get a tour in still pictures.",
      },
    ],
    source: {
      label: "See the code",
      href: "https://github.com/andreasbbusk/atlas",
    },
    tags: ["WebGPU", "Vue", "TypeScript"],
    background: "#1b2a6b",
    steps: WORLDS.map((world) => world.name),
    firstStep: 2,
  },
];
