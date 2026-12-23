import Link from "next/link";
import { ViewTransition } from "react";
import { Picture } from "./picture";
import type { Story } from "./stories";
import { BUTTON, HEADING } from "./styles";

/** A project on the pink overview. Opening it grows the green card into the project's page. */
export function Card({ story: { id, name, question, line } }: { story: Story }) {
  return (
    <ViewTransition name={`panel-${id}`} share="panel" default="none">
      <article className="depth-card mx-[1.6vw] overflow-clip rounded-[clamp(1.5rem,2.6vw,3rem)] bg-[#0b3b30] pb-[12svh] text-white max-sm:mx-2">
        <header className="depth-text px-[2.4vw] pt-[14svh] pb-[14svh] max-sm:px-4">
          <h2 className={HEADING}>{question}</h2>
          <p className="mt-8 max-w-[44ch] text-[clamp(1.15rem,1.6vw,1.6rem)] leading-snug tracking-[-0.01em] text-pretty">
            {line}
          </p>
          <Link href={`/${id}`} className={`${BUTTON} mt-10`}>
            Open {name}
          </Link>
        </header>
        <Picture id={id} />
      </article>
    </ViewTransition>
  );
}
