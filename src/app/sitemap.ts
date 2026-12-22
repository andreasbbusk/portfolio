import type { MetadataRoute } from "next";
import { getSiteUrlString } from "@/config/site-url";
import { getAllCaseStudySlugs } from "@/features/case-study/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrlString();

  return [
    { url: siteUrl },
    ...getAllCaseStudySlugs().map((slug) => ({
      url: `${siteUrl}/works/${slug}`,
    })),
  ];
}
