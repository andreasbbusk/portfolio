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
      details="I can do both design and code, and I enjoy doing both. Most of what I build is dashboards and tools people work in every day. There, the shape of the data decides what the screen can do."
      facts={[
        ["Name", "Andreas Busk Mikkelsen"],
        ["Based in", "Aarhus, Denmark"],
        ["Degree", "Bachelor in Web Development"],
      ]}
      action={{ label: "Download CV", href: "/cv.pdf" }}
      picture={
        <div className="depth-picture">
          <TimelineScene />
        </div>
      }
      rows={ABOUT_ROWS}
    />
  );
}
