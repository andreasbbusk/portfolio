"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Bar } from "./bar";
import { SCENES } from "./scenes";
import { ContactScene } from "./scenes/contact";
import { OPENING_BACKGROUND, OpeningScene } from "./scenes/opening";
import { STORIES, type StoryId } from "./stories";

const FIRST_STEPS = Object.fromEntries(
  STORIES.map((story) => [story.id, story.firstStep]),
) as Record<StoryId, number>;

export function Stage() {
  const [current, setCurrent] = useState("start");
  const [steps, setSteps] = useState(FIRST_STEPS);
  const stageRef = useRef<HTMLDivElement>(null);
  const story = STORIES.find(({ id }) => id === current);

  const setStep = (id: StoryId, step: number) =>
    setSteps((previous) => ({ ...previous, [id]: step }));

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
    <div ref={stageRef} data-stage className="[font-family:var(--font-schibsted)]">
      <Section
        id="start"
        heading="I design what you see and build what makes it work."
        line="Andreas Busk Mikkelsen, frontend developer in Aarhus."
        background={OPENING_BACKGROUND}
        isFirst
        isLight
      >
        <OpeningScene />
      </Section>
      {STORIES.map(({ id, name, question, line, background }) => {
        const Scene = SCENES[id];
        return (
          <Section
            key={id}
            id={id}
            heading={question}
            line={line}
            background={background}
            link={
              <Link
                href={`/${id}`}
                aria-label={`How ${name} works`}
                className="mt-[2.6svh] inline-flex h-11 items-center rounded-xl bg-white px-4 text-[15px] font-semibold text-[#19211e] transition-colors hover:bg-[#ffd34d]"
              >
                How it works
              </Link>
            }
          >
            <Scene
              step={steps[id]}
              isActive={id === current}
              onStep={(step) => setStep(id, step)}
            />
          </Section>
        );
      })}
      <Section
        id="contact"
        heading="Need both sides in one person?"
        line="Write to me. If I’m slow to answer, I’m at the gym or cooking."
        background="#ffc93d"
        isLight
      >
        <ContactScene />
      </Section>
      <Bar
        current={current}
        story={story}
        step={story ? steps[story.id] : 0}
        onStep={(step) => story && setStep(story.id, step)}
      />
    </div>
  );
}

function Section({
  id,
  heading,
  line,
  link,
  background,
  children,
  isFirst = false,
  isLight = false,
}: {
  id: string;
  heading: string;
  line: string;
  link?: ReactNode;
  background: string;
  children: ReactNode;
  isFirst?: boolean;
  /** The background is light, so its text is dark. */
  isLight?: boolean;
}) {
  const Heading = isFirst ? "h1" : "h2";
  return (
    <section
      id={id}
      style={{ background }}
      className={cn("relative h-svh overflow-clip", isLight ? "text-[#19211e]" : "text-white")}
    >
      {children}
      <div className="pointer-events-none absolute inset-x-[4vw] top-[7svh] max-sm:inset-x-5 [&>a]:pointer-events-auto">
        <Heading className="max-w-[19ch] text-[clamp(2.4rem,min(6vw,10.5svh),7rem)] leading-[0.96] font-[560] tracking-[-0.045em] text-balance">
          {heading}
        </Heading>
        <p className="mt-[2.2svh] text-[clamp(1rem,1.4vw,1.35rem)]">{line}</p>
        {link}
      </div>
    </section>
  );
}
