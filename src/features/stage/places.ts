import { CONTACT_EMAIL, CONTACT_LINKS } from "@/features/contact/content";
import { ABOUT_ROWS, rowId, STORIES } from "./stories";

export type PlaceLink = { label: string; href: string };
export type Place = { id: string; name: string; short: string; links: PlaceLink[] };

const PROJECTS: Place[] = STORIES.map(({ id, name, short, points, images, source }) => ({
  id,
  name,
  short,
  links: [
    { label: `Open ${name}`, href: `/${id}` },
    ...points.map(({ title }) => ({ label: title, href: `/${id}#${rowId(title)}` })),
    ...(images ? [{ label: "Pictures", href: `/${id}#pictures` }] : []),
    ...(source ? [source] : []),
  ],
}));

const ABOUT: Place = {
  id: "about",
  name: "About",
  short: "Work, studies and skills",
  links: [
    { label: "Open About", href: "/about" },
    ...ABOUT_ROWS.map(({ title }) => ({ label: title, href: `/about#${rowId(title)}` })),
  ],
};

const CONTACT: Place = {
  id: "contact",
  name: "Contact",
  short: "Email, CV, LinkedIn and GitHub",
  links: [{ label: `Write to ${CONTACT_EMAIL}`, href: `mailto:${CONTACT_EMAIL}` }, ...CONTACT_LINKS],
};

/** The whole site, as the menu shows it. */
export const GROUPS = [
  { label: "Projects", places: PROJECTS },
  { label: "Me", places: [ABOUT, CONTACT] },
];

export const PLACES = GROUPS.flatMap(({ places }) => places);
