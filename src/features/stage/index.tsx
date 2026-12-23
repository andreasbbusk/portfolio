import { ViewTransition } from "react";
import { Card } from "./card";
import { OpeningScene } from "./scenes/opening";
import { STORIES } from "./stories";
import { HEADING } from "./styles";

/** The front page: who I am, then one card per project. */
export function Stage() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div id="start" data-place="start">
        {/* Stays while the work slides over it. That is all the depth there is: moving things by the
            scroll position trails the smooth scrolling by a frame, and it shows. */}
        <section className="top-0 flex min-h-svh flex-col overflow-clip [@media(min-height:640px)]:sticky">
          <header className="px-[4vw] pt-[10svh] pb-[8svh] max-sm:px-5">
            <h1 className={HEADING}>I design and build web apps.</h1>
            <p className="mt-8 max-w-[44ch] text-pretty text-[clamp(1.15rem,1.6vw,1.6rem)] leading-snug tracking-[-0.01em]">
              I’m Andreas Busk Mikkelsen, a frontend developer in Aarhus. I mostly make tools people use at work.
            </p>
          </header>
          <div className="relative mt-auto portrait:pb-20">
            <OpeningScene />
          </div>
        </section>
        <div id="work" className="relative grid grid-cols-1 gap-y-[16svh] bg-linear-to-b from-transparent from-[4rem] to-ground to-[4rem]">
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
