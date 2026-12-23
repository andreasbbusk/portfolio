import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Bar } from "./bar";
import { BUTTON } from "./button";
import type { Story } from "./stories";

type DetailPageProps = {
  /** What the bar and its menu mark as open. */
  current: string;
  name: string;
  details: string;
  facts: [label: string, value: string][];
  action?: { label: string; href: string };
  /** The flat picture between the introduction and the rows. */
  picture: ReactNode;
  rows: { title: string; text: string }[];
  images?: Story["images"];
  background: string;
  /** The background is light, so its text is dark. */
  isLight?: boolean;
  next: { href: string; label: string; heading: string; background: string; isLight?: boolean };
};

const textColor = (isLight?: boolean) => (isLight ? "text-[#19211e]" : "text-white");

/** Every page below the front page: name, picture, rows, and the way on. */
export function DetailPage({
  current,
  name,
  details,
  facts,
  action,
  picture,
  rows,
  images,
  background,
  isLight,
  next,
}: DetailPageProps) {
  return (
    <div className="[font-family:var(--font-schibsted)]">
      <article style={{ background }} className={cn("overflow-clip pb-[24svh]", textColor(isLight))}>
        <header className="px-[4vw] py-[16svh] max-sm:px-5">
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
        {picture}
        <div className="relative px-[4vw] pt-[22svh] max-sm:px-5" style={{ background }}>
          {rows.map(({ title, text }) => (
            <section
              key={title}
              className="grid gap-x-[4vw] gap-y-4 border-t border-current/20 py-[7svh] md:grid-cols-2"
            >
              <h2 className="text-[clamp(1.8rem,3.2vw,3.2rem)] leading-[1.05] font-[560] tracking-[-0.035em] text-balance">
                {title}
              </h2>
              <p className="max-w-[40ch] text-[clamp(1.15rem,1.5vw,1.5rem)] leading-normal text-pretty">
                {text}
              </p>
            </section>
          ))}
          {images && (
            <div className="grid gap-y-[14svh] pt-[12svh]">
              {images.map(({ caption, alt, ...image }) => (
                <figure key={image.src}>
                  <Image {...image} alt={alt} sizes="92vw" className="h-auto w-full rounded-xl" />
                  <figcaption className="mt-5 max-w-[60ch] text-lg text-pretty">{caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </article>
      <Link
        href={next.href}
        style={{ background: next.background }}
        className={cn("group block px-[4vw] pt-[18svh] pb-[30svh] max-sm:px-5", textColor(next.isLight))}
      >
        <span className="text-xl">{next.label}</span>
        <span className="mt-5 block max-w-[19ch] text-[clamp(2.6rem,6.4vw,7.5rem)] leading-[0.98] font-[560] tracking-[-0.045em] text-balance underline-offset-[0.12em] group-hover:underline group-hover:decoration-[0.05em]">
          {next.heading}
        </span>
      </Link>
      <Bar current={current} />
    </div>
  );
}
