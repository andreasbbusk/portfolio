import Image from "next/image";
import { ViewTransition, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { rowId, type Story } from "./stories";
import { BUTTON } from "./styles";

type DetailPageProps = {
  /** A story's id, or "about". */
  id: string;
  name: string;
  details: string;
  facts: [label: string, value: string][];
  action?: { label: string; href: string };
  /** The flat picture between the introduction and the rows. */
  picture: ReactNode;
  rows: { title: string; text: string; drawing?: ReactNode }[];
  images?: Story["images"];
  /** Projects are green. Everything else keeps the pink of the overview. */
  isProject?: boolean;
  /** Follows the page itself, back on pink. */
  next?: ReactNode;
};

/** Every page below the front page: name, picture, rows. */
export function DetailPage({
  id,
  name,
  details,
  facts,
  action,
  picture,
  rows,
  images,
  isProject,
  next,
}: DetailPageProps) {
  return (
    // Has to be outermost, or React doesn't play the entrance.
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>
        <article
          data-place={id}
          className={cn(
            "relative overflow-clip pb-[20svh]",
            isProject && "bg-[#0b3b30] text-white",
          )}
        >
          {isProject && (
            <ViewTransition name={`panel-${id}`} share="panel" default="none">
              <div className="absolute inset-x-0 top-0 h-svh bg-[#0b3b30]" />
            </ViewTransition>
          )}
          <div className="relative">
            <header className="depth-hero px-[4vw] py-[16svh] max-sm:px-5">
              <h1 className="text-[clamp(3.2rem,10vw,11rem)] leading-[0.96] font-[560] tracking-[-0.045em]">
                {name}
              </h1>
              <p className="mt-10 max-w-[38ch] text-[clamp(1.3rem,2.1vw,2.1rem)] leading-[1.35] tracking-[-0.015em] text-pretty">
                {details}
              </p>
              <dl className="mt-[10svh] grid gap-x-[4vw] gap-y-8 text-lg md:grid-cols-3">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="opacity-75">{label}</dt>
                    <dd className="mt-1 font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              {action && (
                <a
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(BUTTON, "mt-12")}
                >
                  {action.label}
                </a>
              )}
            </header>
            <div id="picture" className="relative scroll-mt-[16svh]">
              {picture}
            </div>
            <div className="px-[4vw] pt-[20svh] max-sm:px-5">
              {rows.map(({ title, text, drawing }) => (
                <section
                  key={title}
                  id={rowId(title)}
                  className="grid scroll-mt-[12svh] items-center gap-x-[4vw] gap-y-8 border-t border-current/20 py-[7svh] md:grid-cols-2"
                >
                  {drawing ? (
                    <>
                      <div className="depth-text">
                        <RowTitle>{title}</RowTitle>
                        <RowText className="mt-6">{text}</RowText>
                      </div>
                      <div className="depth-picture">{drawing}</div>
                    </>
                  ) : (
                    <>
                      <RowTitle>{title}</RowTitle>
                      <RowText>{text}</RowText>
                    </>
                  )}
                </section>
              ))}
              {images && (
                <div id="pictures" className="grid scroll-mt-[8svh] gap-y-[14svh] pt-[12svh]">
                  {images.map(({ caption, alt, ...image }) => (
                    <figure key={image.src} className="depth-card">
                      <Image
                        {...image}
                        alt={alt}
                        sizes="92vw"
                        className="h-auto w-full rounded-2xl"
                      />
                      <figcaption className="mt-5 max-w-[60ch] text-lg text-pretty">
                        {caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </div>
        </article>
        {next}
      </div>
    </ViewTransition>
  );
}

function RowTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-[clamp(1.8rem,3.2vw,3.2rem)] leading-[1.05] font-[560] tracking-[-0.035em] text-balance">
      {children}
    </h2>
  );
}

function RowText({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "max-w-[40ch] text-[clamp(1.15rem,1.5vw,1.5rem)] leading-normal text-pretty",
        className,
      )}
    >
      {children}
    </p>
  );
}
