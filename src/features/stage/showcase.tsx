import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { cn } from "@/utils/cn";
import { Picture } from "./picture";
import { ROWS } from "./scenes/rows";
import { STORIES, type StoryId } from "./stories";
import { BUTTON, LEAD, PANEL, TITLE } from "./styles";
import { TextRows } from "./text-rows";
import { Thing } from "./thing";

const SKILLS = [
  {
    title: "Design",
    text: "I work out what each screen needs to show, and what it can leave out.",
  },
  {
    title: "Code",
    text: "React, Next.js and TypeScript in the browser, with Postgres and server code behind it.",
  },
  {
    title: "Check",
    text: "Tests, a run through the pages in a real browser, and a look at them myself.",
  },
];

type IntroProps = {
  id: StoryId;
  /** Which of the project's points the picture beside it shows. */
  point?: number;
  isOnDeep?: boolean;
};

/** What a project is, and the way to its page. */
function Intro({ id, point, isOnDeep }: IntroProps) {
  const { name, line, points } = STORIES.find((story) => story.id === id)!;
  return (
    <div>
      <h2 className={TITLE}>{name}</h2>
      <p className={`${LEAD} max-w-[34ch]`}>{line}</p>
      {point !== undefined && (
        <p className="mt-4 max-w-[42ch] text-lg leading-normal text-pretty">{points[point].text}</p>
      )}
      <Link
        href={`/${id}`}
        className={cn(BUTTON, "mt-7", isOnDeep && "bg-white text-ink hover:bg-white/85")}
      >
        See how it works<span className="sr-only">: {name}</span>
      </Link>
    </div>
  );
}

const SPLIT =
  "grid items-center gap-x-[6vw] gap-y-10 px-[4vw] pt-[clamp(6rem,18svh,11rem)] max-sm:px-5 md:grid-cols-2";
const CARD = "rounded-[clamp(1.5rem,2.6vw,3rem)] bg-deep p-[clamp(1.75rem,4.5vw,5rem)] text-white";

/** Below the table: one thing to see from each project, and who made them. */
export function Showcase() {
  return (
    <>
      <section className={PANEL}>
        <div className="px-[2.4vw] pt-[clamp(3rem,9svh,6rem)] pb-[clamp(3rem,8svh,5rem)] max-sm:px-4">
          <Intro id="engredo-hub" isOnDeep />
        </div>
        <div className="pb-[clamp(2.5rem,9svh,6rem)]">
          <Picture id="engredo-hub" />
        </div>
      </section>

      <section className={SPLIT}>
        <Intro id="agents" point={1} />
        <div className={CARD}>{ROWS.agents![1]}</div>
      </section>

      <section className={SPLIT}>
        <div className="md:order-last">
          <Intro id="first-look" point={0} />
        </div>
        <div className={CARD}>{ROWS["first-look"]![0]}</div>
      </section>

      <section className="pt-[clamp(6rem,18svh,11rem)]">
        <Image
          src="/images/stories/atlas-mars.webp"
          width={2160}
          height={1350}
          alt="A river running into a lake in a wide crater on Mars, from the film"
          sizes="97vw"
          className="mx-[1.6vw] h-[min(46vw,78svh)] w-[calc(100%-3.2vw)] rounded-[clamp(1.5rem,2.6vw,3rem)] object-cover object-bottom max-sm:mx-2 max-sm:w-[calc(100%-1rem)]"
        />
        <div className="px-[4vw] pt-10 max-sm:px-5">
          <Intro id="atlas" />
        </div>
      </section>

      <section className="grid items-center gap-x-[6vw] px-[4vw] pt-[clamp(6rem,18svh,11rem)] max-sm:px-5 md:grid-cols-[1fr_1.4fr]">
        <ViewTransition name="thing-about" share="thing" default="none">
          <Thing id="about" isLazy className="relative max-md:-mt-14 max-md:mx-auto max-md:w-[min(80vw,24rem)]" />
        </ViewTransition>
        <div>
          <h2 className={TITLE}>I do both the design and the code.</h2>
          <p className={`${LEAD} mb-9 max-w-[46ch]`}>
            Most of what I build is dashboards and tools people use at work.
          </p>
          <TextRows rows={SKILLS} />
          <Link href="/about" className={cn(BUTTON, "mt-4")}>
            More about me
          </Link>
        </div>
      </section>
    </>
  );
}
