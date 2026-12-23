import { STORIES } from "./stories";

export type Place = { id: string; name: string; short: string; href: string };

/** The whole site, as the menu shows it. */
export const GROUPS: { label: string; places: Place[] }[] = [
  {
    label: "Projects",
    places: STORIES.map(({ id, name, short }) => ({ id, name, short, href: `/${id}` })),
  },
  {
    label: "Me",
    places: [
      { id: "about", name: "About", short: "Work, studies and skills", href: "/about" },
      { id: "contact", name: "Contact", short: "Email, LinkedIn and GitHub", href: "#contact" },
      { id: "cv", name: "Download CV", short: "Opens as a PDF", href: "/cv.pdf" },
    ],
  },
];

export const PLACES = GROUPS.flatMap(({ places }) => places);
