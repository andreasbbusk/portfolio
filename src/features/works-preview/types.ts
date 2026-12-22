import type { ReactNode } from "react";

type ProjectLink = {
  external?: boolean;
  href: string;
  label: string;
};

export type ProjectMetaProps = {
  description: ReactNode;
  primaryLink: ProjectLink;
  secondaryLink?: ProjectLink;
  stack: string;
  title: ReactNode;
};
