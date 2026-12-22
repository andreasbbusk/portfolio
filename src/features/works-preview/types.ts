import type { ReactNode } from "react";

type ProjectLink = {
  external?: boolean;
  href: string;
  label: string;
  /** Project name, read by screen readers and search engines after the label. */
  project?: string;
};

export type ProjectMetaProps = {
  description: ReactNode;
  primaryLink: ProjectLink;
  secondaryLink?: ProjectLink;
  stack: string;
  title: ReactNode;
};
