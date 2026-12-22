import { CASE_STUDIES } from "@/features/case-study/data";

export type NavItem = {
  number: string;
  label: string;
  href: string;
  subtitle?: string;
};

/** Built on the server so the case study texts stay out of the client bundle. */
export const NAV_ITEMS: NavItem[] = [
  { number: "01", label: "Home", href: "/" },
  ...CASE_STUDIES.map((cs, i) => ({
    number: String(i + 2).padStart(2, "0"),
    label: cs.title,
    href: `/works/${cs.slug}`,
    subtitle: cs.subtitle,
  })),
];
