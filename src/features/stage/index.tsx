"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Bar } from "./bar";
import { AgentsPicture, AgentsWorkings } from "./scenes/agents";
import { AtlasPicture, AtlasWorkings } from "./scenes/atlas";
import { ContactDrawing } from "./scenes/contact";
import { EngredoPicture, EngredoWorkings } from "./scenes/engredo";
import { FirstLookPicture, FirstLookWorkings } from "./scenes/first-look";
import { OpeningPicture, OpeningWorkings } from "./scenes/opening";
import { STORIES, type StoryId } from "./stories";

type SceneProps = { step: number; isActive: boolean };

const SCENES: Record<
  StoryId,
  {
    Picture: (props: SceneProps) => ReactNode;
    Workings: (props: SceneProps) => ReactNode;
  }
> = {
  atlas: { Picture: AtlasPicture, Workings: AtlasWorkings },
  "first-look": { Picture: FirstLookPicture, Workings: FirstLookWorkings },
  engredo: { Picture: EngredoPicture, Workings: EngredoWorkings },
  agents: { Picture: AgentsPicture, Workings: AgentsWorkings },
};

const FIRST_STEPS = Object.fromEntries(
  STORIES.map((story) => [story.id, story.firstStep]),
) as Record<StoryId, number>;

export function Stage() {
  const [current, setCurrent] = useState("start");
  const [steps, setSteps] = useState(FIRST_STEPS);
  const stageRef = useRef<HTMLDivElement>(null);
  const story = STORIES.find(({ id }) => id === current);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      // A line across the middle of the screen: what it touches is current.
      { rootMargin: "-50% 0px" },
    );
    for (const section of stageRef.current?.querySelectorAll("section") ?? []) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={stageRef}
      data-stage
      className="[font-family:var(--font-schibsted)] text-[#19211e]"
    >
      <Section
        id="start"
        heading="I design what you see and build what makes it work."
        line="Andreas Busk Mikkelsen, frontend developer in Aarhus."
        background="#02050b"
        picture={<OpeningPicture />}
        workings={<OpeningWorkings />}
        isFirst
      />
      {STORIES.map(({ id, question, line, details, tags, background }) => {
        const { Picture, Workings } = SCENES[id];
        const props = { step: steps[id], isActive: id === current };
        return (
          <Section
            key={id}
            id={id}
            heading={question}
            line={line}
            background={background}
            picture={<Picture {...props} />}
            workings={<Workings {...props} />}
          >
            <div className="grid gap-y-6 bg-[#e7e9e7] px-[4vw] py-[20svh] max-sm:px-5 sm:grid-cols-[54vw_1fr]">
              <p className="max-w-[34ch] text-[clamp(1.25rem,1.9vw,1.9rem)] leading-snug tracking-[-0.015em] text-pretty">
                {details}
              </p>
              <ul className="text-[clamp(1rem,1.2vw,1.2rem)] leading-relaxed text-[#4d5753]">
                {tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}
      <Section
        id="contact"
        heading="Need both sides in one person?"
        line="Write to me. If I’m slow to answer, I’m at the gym or cooking."
        background="#ffc93d"
        isLight
        picture={<ContactDrawing />}
        workings={<ContactDrawing isOutline />}
      />
      <Bar
        current={current}
        story={story}
        step={story ? steps[story.id] : 0}
        onStep={(step) =>
          story && setSteps((previous) => ({ ...previous, [story.id]: step }))
        }
      />
    </div>
  );
}

type SectionProps = {
  id: string;
  heading: string;
  line: string;
  background: string;
  picture: ReactNode;
  workings: ReactNode;
  isFirst?: boolean;
  /** The picture's background is light, so its text is dark. */
  isLight?: boolean;
  /** Calm text below the picture. */
  children?: ReactNode;
};

function Section({
  id,
  heading,
  line,
  background,
  picture,
  workings,
  isFirst = false,
  isLight = false,
  children,
}: SectionProps) {
  const Heading = isFirst ? "h1" : "h2";
  const headingClass =
    "max-w-[19ch] text-[clamp(2.4rem,min(6vw,10.5svh),7rem)] leading-[0.96] font-[560] tracking-[-0.045em] text-balance";
  const lineClass = "mt-[2.2svh] text-[clamp(1rem,1.4vw,1.35rem)]";
  const textClass =
    "pointer-events-none absolute inset-x-[4vw] top-[9svh] max-sm:inset-x-5";

  return (
    <section id={id}>
      {/* `clip`, not `hidden`: a hidden overflow would become the timeline's scroller. */}
      <div className="relative h-svh overflow-clip bg-[#e7e9e7]">
        {/* Repeats the text so it changes colour exactly at the line. */}
        <div aria-hidden className="absolute inset-0">
          {workings}
          <div className={textClass}>
            <p className={headingClass}>{heading}</p>
            <p className={lineClass}>{line}</p>
          </div>
        </div>
        <div
          data-uncover={isFirst ? undefined : ""}
          className={cn(
            "absolute inset-0 [clip-path:inset(0_42%_0_0)]",
            !isLight && "text-white",
          )}
          style={{ background }}
        >
          {picture}
          <div className={textClass}>
            <Heading className={headingClass}>{heading}</Heading>
            <p className={lineClass}>{line}</p>
          </div>
        </div>
        {isFirst && (
          <p className="absolute top-1/2 left-[58%] -translate-x-1/2 text-[15px] font-semibold">
            <span className="absolute right-4 whitespace-nowrap text-white">What you see</span>
            <span className="absolute left-4 whitespace-nowrap">How it works</span>
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
