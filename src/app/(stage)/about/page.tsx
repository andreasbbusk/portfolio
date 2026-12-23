import { pageMetadata } from "@/config/metadata";
import { DetailPage } from "@/features/stage/detail-page";
import { TimelineScene } from "@/features/stage/scenes/timeline";
import { ABOUT_ROWS } from "@/features/stage/stories";
import { PANEL } from "@/features/stage/styles";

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
      line="I design and code, and I enjoy both."
      details="Most of what I build is dashboards and tools people use at work. When I’m not coding, I’m at the gym or cooking."
      facts={[
        ["Name", "Andreas Busk Mikkelsen"],
        ["Based in", "Aarhus, Denmark"],
        ["Degree", "Bachelor in Web Development"],
      ]}
      action={{ label: "Download CV", href: "/cv.pdf" }}
    >
      <div className={PANEL}>
        <h2 className="px-[2.4vw] pt-[clamp(2.5rem,9svh,6rem)] pb-[5svh] text-xl font-semibold max-sm:px-4">
          Where I’ve studied and worked
        </h2>
        <TimelineScene />
      </div>
      <dl className="px-[4vw] pt-[clamp(4rem,11svh,7rem)] max-sm:px-5">
        {ABOUT_ROWS.map(({ title, text }) => (
          <div
            key={title}
            className="grid gap-x-[4vw] gap-y-2 border-t-2 border-ink/15 py-7 md:grid-cols-[1fr_1.6fr]"
          >
            <dt className="text-2xl leading-tight font-semibold tracking-[-0.02em]">{title}</dt>
            <dd className="max-w-[58ch] text-lg leading-normal text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
    </DetailPage>
  );
}
