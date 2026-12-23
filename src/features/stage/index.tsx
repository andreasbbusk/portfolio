"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CONTACT_EMAIL, CONTACT_LINKS } from "@/features/contact/content";
import { cn } from "@/utils/cn";
import { Bar } from "./bar";
import { BUTTON } from "./button";
import { SCENES } from "./scenes";
import { ContactScene } from "./scenes/contact";
import { OPENING_BACKGROUND, OpeningScene } from "./scenes/opening";
import { CONTACT_SECTION, STORIES, type StoryId } from "./stories";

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
    const sections = [...(stageRef.current?.querySelectorAll("section") ?? [])];
    const observer = new IntersectionObserver(
      () => {
        // Measured, not read from the entries: a resize reports only what changed.
        const middle = window.innerHeight / 2;
        const section = sections.find((item) => item.getBoundingClientRect().bottom > middle);
        if (section) setCurrent(section.id);
      },
      // A line across the middle of the screen: what it touches is current.
      { rootMargin: "-50% 0px" },
    );
    for (const section of sections) observer.observe(section);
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
            actions={
              <Link href={`/${id}`} aria-label={`How ${name} works`} className={BUTTON}>
                How it works
              </Link>
            }
          >
            <Scene step={steps[id]} onStep={(step) => setStep(id, step)} />
          </Section>
        );
      })}
      <Section
        id="contact"
        heading={CONTACT_SECTION.heading}
        line="Write to me. If I’m slow to answer, I’m at the gym or cooking."
        background={CONTACT_SECTION.background}
        isLight
        actions={
          <>
            <a href={`mailto:${CONTACT_EMAIL}`} className={cn(BUTTON, "hover:bg-[#19211e] hover:text-white")}>
              {CONTACT_EMAIL}
            </a>
            {CONTACT_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 text-lg font-semibold underline-offset-4 hover:underline"
              >
                {label}
              </a>
            ))}
          </>
        }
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
  actions,
  background,
  children,
  isFirst = false,
  isLight = false,
}: {
  id: string;
  heading: string;
  line: string;
  actions?: ReactNode;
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
      className={cn(
        "flex min-h-svh flex-col overflow-clip",
        isLight ? "text-[#19211e]" : "text-white",
        !isFirst && "pb-[26svh]",
      )}
    >
      <header
        className={cn(
          "px-[4vw] max-sm:px-5",
          isFirst ? "pt-[10svh] pb-[8svh]" : "pt-[20svh] pb-[16svh]",
        )}
      >
        <Heading className="max-w-[19ch] text-[clamp(2.6rem,6.4vw,7.5rem)] leading-[0.98] font-[560] tracking-[-0.045em] text-balance">
          {heading}
        </Heading>
        <p className="mt-8 max-w-[44ch] text-[clamp(1.15rem,1.6vw,1.6rem)] leading-snug tracking-[-0.01em] text-pretty">
          {line}
        </p>
        {actions && (
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">{actions}</div>
        )}
      </header>
      <div className={isFirst ? "mt-auto" : undefined}>{children}</div>
    </section>
  );
}
