import type { Metadata } from "next";
import { getSiteUrlString } from "@/config/site-url";

export const SITE_NAME = "Andreas Busk Mikkelsen";

/** Lets every page's structured data point at the same person. */
export const AUTHOR_ID = `${getSiteUrlString()}/#person`;

/** Next replaces `openGraph` as a whole, so each page needs the full object to share as itself. */
export function pageMetadata({
  title,
  description,
  path,
  hasOwnImage = false,
}: {
  title: string;
  description: string;
  path: string;
  /** The route has an opengraph-image file, which `images` would override. */
  hasOwnImage?: boolean;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_DK",
      siteName: SITE_NAME,
      url: path,
      title: `${title} | ${SITE_NAME}`,
      description,
      ...(!hasOwnImage && {
        images: [
          {
            url: "/opengraph-image.png",
            width: 1200,
            height: 630,
            alt: `${SITE_NAME} portfolio preview`,
          },
        ],
      }),
    },
  };
}
