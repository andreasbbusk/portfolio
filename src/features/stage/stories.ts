export type StoryId = "engredo-hub" | "agents" | "first-look" | "atlas";

export type Story = {
  id: StoryId;
  name: string;
  /** A few words for the menu. */
  short: string;
  /** What it is, in one sentence. */
  line: string;
  /** What the picture shows. */
  caption: string;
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
 * air is as dense as ours), and what that does to water. From NASA's planetary fact sheet.
 */
export const WORLDS = [
  { name: "Venus", distance: 0.723, temperature: 464, water: ["Too hot for", "liquid water"] },
  { name: "Earth", distance: 1, temperature: 15, water: ["Just right for", "liquid water"] },
  { name: "Mars", distance: 1.524, temperature: -65, water: ["Too cold for", "liquid water"] },
  { name: "Saturn", distance: 9.58, temperature: -140, water: ["So cold that", "water is ice"] },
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

/** Real changes to this site. `stoppedBy` counts the gates in the drawing; without it the change went live. */
export const CHANGES = [
  { name: "Security hole", title: "A package with a known security hole", stoppedBy: 0 },
  { name: "Wrong section", title: "The menu shows the wrong section", stoppedBy: 1 },
  { name: "Halfway down", title: "A new page opens halfway down", stoppedBy: 2 },
  { name: "Faster start", title: "The first page loads faster", stoppedBy: -1 },
];

export const STORIES: Story[] = [
  {
    id: "engredo-hub",
    name: "Engredo Hub",
    short: "Stock, production and shipping in one app",
    line: "An app for stock, production and shipping, built for Engredo ApS.",
    caption: "Pick a raw material to see which customers it ended up with. The data is made up.",
    details:
      "It keeps track of what comes in, what gets made and what is sent out. If a raw material turns out to be bad, the app shows who received it.",
    points: [
      {
        title: "Nothing gets deleted",
        text: "Mistakes are fixed with a new entry, so every number can be explained.",
      },
      {
        title: "Bad batches are blocked",
        text: "A batch on hold can’t be used until someone approves it.",
      },
      {
        title: "Oldest first",
        text: "The app suggests the batch that expires first.",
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
    name: "AI workflow",
    short: "How I build with AI and check its work",
    line: "How I build with AI and check its work.",
    caption: "Pick a change to this site to see which check stopped it.",
    details:
      "AI writes much of my code. Every change goes through three checks before it goes live: a code check, a test in the browser and my own review.",
    points: [
      {
        title: "Small changes",
        text: "Each change is separate, so it’s easy to review and undo.",
      },
      {
        title: "AI tests its own work",
        text: "It opens the page in a browser and tries it before I look.",
      },
      {
        title: "I have the final say",
        text: "This site used to be pink. It worked, but I didn’t like it.",
      },
    ],
    source: {
      label: "See the pull requests",
      href: "https://github.com/andreasbbusk/portfolio/pulls?q=is%3Apr+is%3Amerged",
    },
    year: "2026",
    role: "Direction, review and final say",
    tags: ["Claude Code", "GitHub", "Playwright"],
    steps: CHANGES.map((change) => change.name),
    firstStep: 2,
  },
  {
    id: "first-look",
    name: "First Look",
    short: "Shows why a web page loads slowly",
    line: "A tool that shows why a web page loads slowly.",
    caption: "A web page as it loads. The labels show when each part appears.",
    details:
      "It records a page while it loads and points to what held it back. I’m still building it.",
    points: [
      {
        title: "It finds the cause",
        text: "On an earlier version of this site, an animation held the text back.",
      },
      {
        title: "It tests the cause",
        text: "Delay one file, and see what else comes later.",
      },
      {
        title: "AI can use it too",
        text: "It reads the result, changes the code and measures again.",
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
    short: "An interactive 3D film in the browser",
    line: "An interactive 3D film about Venus, Mars and Saturn.",
    caption: "Pick a planet to see how warm it is and how big the Sun looks from there.",
    details:
      "You land on Venus, bring water back to Mars and fly through Saturn’s rings. It’s drawn live in the browser, not played as a video.",
    points: [
      {
        title: "Jump to any moment",
        text: "The whole film follows one clock, so I can open and test any second of it.",
      },
      {
        title: "Real landscapes",
        text: "The crater on Mars is built from NASA’s maps of it.",
      },
      {
        title: "Smooth on slower computers",
        text: "If the picture takes too long to draw, the resolution goes down.",
      },
    ],
    images: [
      {
        src: "/images/stories/atlas-earth.webp",
        width: 2160,
        height: 1350,
        alt: "Earth from space under the title The Goldilocks Paradox",
        caption: "The opening, with Earth seen from space.",
      },
      {
        src: "/images/stories/atlas-venus.webp",
        width: 2160,
        height: 1350,
        alt: "The probe Venera 13 on the orange, rocky ground of Venus",
        caption: "The probe Venera 13 on Venus.",
      },
      {
        src: "/images/stories/atlas-mars.webp",
        width: 2160,
        height: 1350,
        alt: "A river running into a lake in a wide crater on Mars",
        caption: "Jezero crater on Mars, with water.",
      },
      {
        src: "/images/stories/atlas-saturn.webp",
        width: 2160,
        height: 1350,
        alt: "Blocks of ice floating in front of Saturn",
        caption: "Inside Saturn’s rings. Planet maps: Solar System Scope, CC BY 4.0.",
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
