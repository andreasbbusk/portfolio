export type StoryId = "engredo-hub" | "agents" | "first-look" | "atlas";

export type Story = {
  id: StoryId;
  name: string;
  /** A few words for the menu. */
  short: string;
  question: string;
  /** One line under the question. */
  line: string;
  /** Opens the story's own page. */
  details: string;
  points: { title: string; text: string }[];
  /** Real pictures of the finished thing, shown on the story's own page. */
  images?: { src: string; width: number; height: number; alt: string; caption: string }[];
  source?: { label: string; href: string };
  year: string;
  role: string;
  tags: string[];
  /** What the arrows in the bar step through, for stories that have them. */
  steps?: string[];
  firstStep: number;
};

/**
 * Mean distance from the Sun in AU, mean temperature in °C (Saturn's where its
 * air is as dense as ours), and where the water went. From NASA's planetary fact sheet.
 */
export const WORLDS = [
  { name: "Venus", distance: 0.723, temperature: 464, water: ["Too much air.", "Oceans gone."] },
  { name: "Earth", distance: 1, temperature: 15, water: ["Enough air.", "Oceans stayed."] },
  { name: "Mars", distance: 1.524, temperature: -65, water: ["Too little air.", "Lakes gone."] },
  { name: "Saturn", distance: 9.58, temperature: -140, water: ["Far too cold.", "Water is ice."] },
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
    short: "Stock, production and shipping in one app",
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
    year: "2026 to now",
    role: "Web developer at Engredo ApS",
    tags: ["React", "TypeScript", "TanStack", "Postgres"],
    steps: LOTS.map((lot) => lot.name),
    firstStep: 1,
  },
  {
    id: "agents",
    name: "Agents",
    short: "How I build with coding agents",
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
    images: [
      {
        src: "/images/stories/agents.webp",
        width: 1726,
        height: 600,
        alt: "Six merged pull requests on GitHub, each with both checks passed",
        caption: "Six of the twelve on GitHub, each with its checks passed.",
      },
    ],
    source: {
      label: "See the pull requests",
      href: "https://github.com/andreasbbusk/portfolio/pulls?q=is%3Apr+is%3Amerged",
    },
    year: "2026",
    role: "Direction, review and final say",
    tags: ["Claude Code", "GitHub", "Playwright"],
    steps: CHANGES.map((_, index) => `${index + 1} of ${CHANGES.length}`),
    firstStep: 2,
  },
  {
    id: "first-look",
    name: "First Look",
    short: "Shows what a page was waiting for",
    question: "Why does this page feel slow?",
    line: "First Look, a tool that shows what a page was waiting for.",
    details:
      "It runs next to the site you’re building and records one load: every request, every element that appears, everything that moves. On my last portfolio it found a headline that stayed hidden for 1.9 seconds. I’m still building it, and the bakery is made up.",
    points: [
      {
        title: "It names the cause",
        text: "The biggest thing on a page can wait for the server, a script, a request or an animation. First Look says which, and for how long.",
      },
      {
        title: "It checks the cause",
        text: "Hold one request back for a second. Everything that waited for it is late too.",
      },
      {
        title: "Coding agents can use it",
        text: "An agent reads the report, changes the code, records again and reads the new numbers, while you watch.",
      },
    ],
    images: [
      {
        src: "/images/stories/first-look.webp",
        width: 1600,
        height: 900,
        alt: "First Look saying that an animation held this site back, above a timeline of the load",
        caption:
          "First Look on an earlier version of this site. The largest text waited for an animation and came in after 408 ms. Now it takes 56 ms on the same computer.",
      },
    ],
    source: {
      label: "See the code",
      href: "https://github.com/andreasbbusk/firstlook",
    },
    year: "2026",
    role: "Idea, design and development",
    tags: ["React", "Node", "TypeScript"],
    firstStep: 0,
  },
  {
    id: "atlas",
    name: "Atlas",
    short: "An interactive film in the browser",
    question: "Why did Earth keep its oceans?",
    line: "Atlas, an interactive film set on Venus, Mars and Saturn.",
    details:
      "You cut the parachute over Venus, bring the water back to Mars and fly in among the ice of Saturn’s rings. Everything is drawn live in the browser, and nothing is a recorded video.",
    points: [
      {
        title: "One number runs the film",
        text: "The time in seconds decides the whole picture. So any moment can be opened, tested and played from there.",
      },
      {
        title: "The places are real",
        text: "The crater on Mars is built from the maps made to land the Perseverance rover there.",
      },
      {
        title: "It gives up pixels before motion",
        text: "When a frame takes too long to draw, it lowers the resolution instead of stuttering.",
      },
    ],
    images: [
      {
        src: "/images/stories/atlas-earth.webp",
        width: 2160,
        height: 1350,
        alt: "Earth from space under the title The Goldilocks Paradox",
        caption: "It opens over the Atlantic, as a satellite saw it on 25 November 2023.",
      },
      {
        src: "/images/stories/atlas-venus.webp",
        width: 2160,
        height: 1350,
        alt: "The probe Venera 13 on the orange, rocky ground of Venus",
        caption: "Venera 13 on Venus, modelled from photographs of the real probe.",
      },
      {
        src: "/images/stories/atlas-mars.webp",
        width: 2160,
        height: 1350,
        alt: "A river running into a lake in a wide crater on Mars",
        caption: "Jezero crater on Mars, with its water back. The land is NASA’s own landing map.",
      },
      {
        src: "/images/stories/atlas-saturn.webp",
        width: 2160,
        height: 1350,
        alt: "Blocks of ice floating in front of Saturn",
        caption: "Inside Saturn’s rings. Planet maps by Solar System Scope, CC BY 4.0.",
      },
    ],
    source: {
      label: "See the code",
      href: "https://github.com/andreasbbusk/atlas",
    },
    year: "2026",
    role: "Story, design and development",
    tags: ["WebGPU", "Vue", "TypeScript"],
    steps: WORLDS.map((world) => world.name),
    firstStep: 0,
  },
];

/** The rows on the About page. */
export const ABOUT_ROWS = [
  {
    title: "Engredo ApS",
    text: "Web developer since March 2026. I build Engredo Hub, their system for stock, production and shipping.",
  },
  {
    title: "Web Development",
    text: "Bachelor’s degree from Business Academy Aarhus, August 2025 to January 2027.",
  },
  {
    title: "Multimedia Design",
    text: "Business Academy Aarhus, August 2023 to June 2025. Interface design, interaction and frontend.",
  },
  {
    title: "What I work with",
    text: "React, Next.js, TypeScript and Tailwind CSS for interfaces. Postgres, Prisma, tRPC and TanStack Query for data. WebGPU, Three.js and Motion for graphics. Playwright and Claude Code to build and check it.",
  },
];

/** The id of a row on its page, so the menu can link to it. */
export const rowId = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");
