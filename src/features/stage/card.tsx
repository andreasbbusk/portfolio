import Link from "next/link";
import { ViewTransition } from "react";
import { Picture } from "./picture";
import type { Story } from "./stories";
import { BUTTON, HEADING } from "./styles";

/** A project on the overview. Opening it grows the deep card into the project's page. */
export function Card({ story: { id, name, question, line } }: { story: Story }) {
  return (
    <ViewTransition name={`panel-${id}`} share="panel panel-card" default="none">
      <article className="shadow-[0_0_0_max(0.45vw,4px)_var(--color-ground)] mx-[1.6vw] overflow-clip rounded-[clamp(1.5rem,2.6vw,3rem)] bg-deep pb-[12svh] text-white max-sm:mx-2">
        <header className="px-[2.4vw] pt-[14svh] pb-[14svh] max-sm:px-4">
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
