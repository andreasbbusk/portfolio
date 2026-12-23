import { ViewTransition } from "react";
import { Card } from "./card";
import { OpeningScene } from "./scenes/opening";
import { STORIES } from "./stories";
import { HEADING } from "./styles";

/** The front page: who I am, then one card per project. */
export function Stage() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>
        <section id="start" data-place="start" className="flex min-h-svh flex-col overflow-clip">
          <header className="depth-hero px-[4vw] pt-[10svh] pb-[8svh] max-sm:px-5">
            <h1 className={HEADING}>I design what you see and build what makes it work.</h1>
            <p className="mt-8 text-[clamp(1.15rem,1.6vw,1.6rem)] leading-snug tracking-[-0.01em]">
              Andreas Busk Mikkelsen, frontend developer in Aarhus.
            </p>
          </header>
          <div className="relative mt-auto portrait:pb-20">
            <OpeningScene />
          </div>
        </section>
        <div id="work" className="grid grid-cols-1 gap-y-[16svh] pt-[10svh]">
          {STORIES.map((story) => (
            <section key={story.id} id={story.id} data-place={story.id} className="scroll-mt-[4svh]">
              <Card story={story} />
            </section>
          ))}
        </div>
      </div>
    </ViewTransition>
  );
}
