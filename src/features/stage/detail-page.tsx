import Image from "next/image";
import { ViewTransition, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { NEAR } from "./objects";
import { BUTTON, LEAD, TABLE } from "./styles";

type DetailPageProps = {
  /** A story's id, or "about". Names the page's object. */
  id: string;
  name: string;
  /** What it is, in one sentence. */
  line: string;
  details?: string;
  facts: [label: string, value: string][];
  action?: { label: string; href: string };
  children: ReactNode;
};

/** Every page below the front page opens the same way: what it is, beside its object up close. */
export function DetailPage({ id, name, line, details, facts, action, children }: DetailPageProps) {
  return (
    // Has to be outermost, or React doesn't play the entrance.
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <article data-place={id}>
        <header className="relative overflow-clip landscape:flex landscape:min-h-[max(100svh,35rem)] landscape:items-center">
          <div className="relative z-1 px-[4vw] max-sm:px-5 landscape:w-[52%] landscape:pt-8 landscape:pb-[12svh] portrait:pt-10">
            <h1 className="text-[clamp(2.75rem,min(7.4vw,15svh),8rem)] leading-none font-semibold tracking-[-0.035em]">
              {name}
            </h1>
            <p className={`${LEAD} max-w-[38ch]`}>{line}</p>
            {details && <p className="mt-4 max-w-[46ch] text-lg leading-normal text-pretty">{details}</p>}
            <dl className="mt-7 grid grid-cols-[max-content_1fr] gap-x-5 gap-y-1 text-[1.0625rem]">
              {facts.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="opacity-80">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            {action && (
              <a href={action.href} target="_blank" rel="noopener noreferrer" className={cn(BUTTON, "mt-8")}>
                {action.label}
              </a>
            )}
          </div>
          <div className={`${TABLE} bottom-0`}>
            <ViewTransition name={`thing-${id}`} share="thing" default="none">
              <Image
                src={`/images/objects/${id}-near.webp`}
                {...NEAR}
                alt=""
                unoptimized
                preload
                draggable={false}
                className="h-auto landscape:absolute landscape:top-[2%] landscape:left-[48.33%] landscape:w-[45%] portrait:mx-auto portrait:-mt-4 portrait:w-[min(100vw,60svh)]"
              />
            </ViewTransition>
          </div>
        </header>
        {children}
      </article>
    </ViewTransition>
  );
}
