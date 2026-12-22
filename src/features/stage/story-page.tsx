"use client";

import Link from "next/link";
import { useState } from "react";
import { Bar } from "./bar";
import { SCENES } from "./scenes";
import { STORIES, type StoryId } from "./stories";

const LINK =
  "inline-flex h-11 items-center rounded-xl bg-white px-4 text-[15px] font-semibold text-[#19211e] transition-colors hover:bg-[#ffd34d]";

export function StoryPage({ id }: { id: StoryId }) {
  const index = STORIES.findIndex((story) => story.id === id);
  const { name, details, points, tags, source, background, firstStep } = STORIES[index];
  const next = STORIES[(index + 1) % STORIES.length];
  const [step, setStep] = useState(firstStep);
  const Scene = SCENES[id];

  return (
    <div className="[font-family:var(--font-schibsted)] text-white">
      <article style={{ background }}>
        <header className="px-[4vw] pt-[7svh] max-sm:px-5">
          <h1 className="text-[clamp(3rem,9vw,10rem)] leading-[0.96] font-[560] tracking-[-0.045em]">
            {name}
          </h1>
          <p className="mt-6 max-w-[38ch] text-[clamp(1.25rem,1.9vw,1.9rem)] leading-snug tracking-[-0.015em] text-pretty">
            {details}
          </p>
        </header>
        <div className="relative mt-12 overflow-clip landscape:aspect-[16/5] portrait:h-[62svh]">
          <Scene step={step} isActive onStep={setStep} />
        </div>
        <div className="grid gap-x-[4vw] gap-y-12 px-[4vw] py-[14svh] max-sm:px-5 md:grid-cols-3">
          {points.map(({ title, text }) => (
            <section key={title}>
              <h2 className="text-[clamp(1.5rem,2.2vw,2.2rem)] leading-tight font-[560] tracking-[-0.03em] text-balance">
                {title}
              </h2>
              <p className="mt-3 max-w-[36ch] text-lg leading-relaxed text-pretty">{text}</p>
            </section>
          ))}
          <p className="flex flex-wrap items-center gap-x-6 gap-y-4 text-lg md:col-span-3">
            {source && (
              <a href={source.href} target="_blank" rel="noopener noreferrer" className={LINK}>
                {source.label}
              </a>
            )}
            Built with {tags.join(", ")}.
          </p>
        </div>
      </article>
      <Link
        href={`/${next.id}`}
        style={{ background: next.background }}
        className="group block px-[4vw] pt-[9svh] pb-40 max-sm:px-5"
      >
        <span className="text-lg">Next, {next.name}</span>
        <span className="mt-3 block max-w-[19ch] text-[clamp(2.4rem,min(6vw,10.5svh),7rem)] leading-[0.96] font-[560] tracking-[-0.045em] text-balance underline-offset-[0.12em] group-hover:underline group-hover:decoration-[0.05em]">
          {next.question}
        </span>
      </Link>
      <Bar current={id} />
    </div>
  );
}
