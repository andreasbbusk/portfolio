import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/config/metadata";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from "@/features/case-study/data";

export const alt = `Case study by ${SITE_NAME}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#ffffff",
        color: "#09090a",
      }}
    >
      <div style={{ display: "flex", height: 6 }}>
        <div style={{ width: 72, background: "#dd2f20" }} />
        <div style={{ width: 72, background: "#264491" }} />
        <div style={{ width: 72, background: "#D4A72C" }} />
        <div style={{ flex: 1, background: "#09090a" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 120, letterSpacing: "-0.04em", lineHeight: 1 }}>
          {study.title}
        </div>
        <div style={{ fontSize: 40, color: "#5f636a" }}>{study.subtitle}</div>
      </div>
      <div style={{ fontSize: 30, color: "#5f636a" }}>{SITE_NAME}</div>
    </div>,
    size,
  );
}
