import { pageMetadata } from "@/config/metadata";
import { DetailPage } from "@/features/stage/detail-page";
import { TimelineScene } from "@/features/stage/scenes/timeline";
import { ABOUT_ROWS } from "@/features/stage/stories";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Andreas Busk Mikkelsen is a web developer in Aarhus who both designs and builds: dashboards, tools for daily work and interactive graphics.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <DetailPage
      id="about"
      name="About me"
      details="I design and code, and I enjoy both. Most of what I build is dashboards and tools people use at work."
      facts={[
        ["Name", "Andreas Busk Mikkelsen"],
        ["Based in", "Aarhus, Denmark"],
        ["Degree", "Bachelor in Web Development"],
      ]}
      action={{ label: "Download CV", href: "/cv.pdf" }}
      picture={<TimelineScene />}
      rows={ABOUT_ROWS}
    />
  );
}
