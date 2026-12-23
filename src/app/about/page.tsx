import { pageMetadata } from "@/config/metadata";
import { DetailPage } from "@/features/stage/detail-page";
import { OPENING_BACKGROUND } from "@/features/stage/scenes/opening";
import { TimelineScene } from "@/features/stage/scenes/timeline";
import { CONTACT_SECTION } from "@/features/stage/stories";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Andreas Busk Mikkelsen is a web developer in Aarhus who both designs and builds: dashboards, tools for daily work and interactive graphics.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1} className="outline-none">
      <DetailPage
        current="about"
        name="About me"
        details="I can do both design and code, and I enjoy doing both. Most of what I build is dashboards and tools people work in every day. There, the shape of the data decides what the screen can do."
        facts={[
          ["Name", "Andreas Busk Mikkelsen"],
          ["Based in", "Aarhus, Denmark"],
          ["Finishes degree", "January 2027"],
        ]}
        action={{ label: "Download CV", href: "/cv.pdf" }}
        picture={<TimelineScene />}
        rows={[
          {
            title: "Engredo A/S",
            text: "Web developer in a student job, since March 2026. I build Engredo Hub, their system for stock, production and shipping.",
          },
          {
            title: "Web Development",
            text: "Bachelor’s degree at Business Academy Aarhus, from August 2025 to January 2027.",
          },
          {
            title: "Multimedia Design",
            text: "Business Academy Aarhus, from August 2023 to June 2025. Interface design, interaction and frontend.",
          },
          {
            title: "What I work with",
            text: "React, Next.js, TypeScript and Tailwind CSS for interfaces. Postgres, Prisma, tRPC and TanStack Query for data. WebGPU, Three.js and Motion for graphics. Playwright and Claude Code to build and check it.",
          },
        ]}
        background={OPENING_BACKGROUND}
        isLight
        next={{
          href: "/#contact",
          label: "Next, Contact",
          heading: CONTACT_SECTION.heading,
          background: CONTACT_SECTION.background,
          isLight: true,
        }}
      />
    </main>
  );
}
