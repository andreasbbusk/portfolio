import type { MetadataRoute } from "next";
import { getSiteUrlString } from "@/config/site-url";
import { getAllCaseStudySlugs } from "@/features/case-study/data";
import { STORIES } from "@/features/stage/stories";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrlString();

  return [
    { url: siteUrl },
    { url: `${siteUrl}/about` },
    ...STORIES.map(({ id }) => ({ url: `${siteUrl}/${id}` })),
    ...getAllCaseStudySlugs().map((slug) => ({
      url: `${siteUrl}/works/${slug}`,
    })),
  ];
}
