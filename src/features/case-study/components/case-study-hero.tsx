import type { CaseStudyMeta } from "@/features/case-study/types";
import { heroEnterClass } from "@/features/styles";
import { cn } from "@/utils/cn";

type CaseStudyHeroProps = {
  title: string;
  subtitle?: string;
  meta: CaseStudyMeta;
};

/**
 * The Specification Sheet
 *
 * Giant title with massive negative space, paired with a rigid metadata grid
 * using 1px borders to separate data points like an architectural specification table.
 * Staggered entrance animation on mount.
 */
export function CaseStudyHero({ title, subtitle, meta }: CaseStudyHeroProps) {
  const metaEntries: { label: string; value: React.ReactNode }[] = [
    { label: "Role", value: meta.role },
    { label: "Stack", value: meta.stack },
    { label: "Year", value: meta.year },
  ];

  if (meta.liveUrl) {
    metaEntries.push({
      label: "Live",
      value: (
        <a
          href={meta.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 decoration-[#09090a]/25 transition-colors duration-200 hover:decoration-[#09090a]"
        >
          {meta.liveLabel ?? meta.liveUrl}
        </a>
      ),
    });
  }

  if (meta.sourceUrl) {
    metaEntries.push({
      label: "Source",
      value: (
        <a
          href={meta.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 decoration-[#09090a]/25 transition-colors duration-200 hover:decoration-[#09090a]"
        >
          {meta.sourceLabel ?? "Repository"}
        </a>
      ),
    });
  }

  return (
    <section className="pt-[clamp(120px,18vw,280px)] pb-[clamp(48px,6vw,96px)]">
      <div className="mx-auto w-full max-w-[1680px] px-6 md:px-12">
        {/* Title block */}
        <div className="mb-[clamp(40px,5vw,80px)]">
          <h1
            className={cn(
              heroEnterClass,
              "slide-in-from-bottom-10 duration-700",
              "[font-family:var(--font-dm-sans)]",
              "text-[clamp(3rem,8vw,8rem)] font-bold leading-[0.92] tracking-[-0.04em] text-[#09090a]",
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={cn(
                heroEnterClass,
                "slide-in-from-bottom-5 duration-600 delay-150",
                "mt-4 font-mono text-sm uppercase tracking-[0.15em] text-[#7e8087]",
              )}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Metadata grid — Bauhaus specification table */}
        <div
          className={cn(
            heroEnterClass,
            "slide-in-from-bottom-5 duration-600 delay-300",
          )}
        >
          {/* Bauhaus compound rule — primary color accents into architectural line */}
          <div aria-hidden="true" className="flex h-[2px] overflow-hidden">
            {[
              { color: "#dd2f20", delay: 0.45 },
              { color: "#264491", delay: 0.5 },
              { color: "#D4A72C", delay: 0.55 },
            ].map(({ color, delay }) => (
              <div
                key={color}
                className="w-7 origin-left animate-[rule-in_0.5s_cubic-bezier(0.22,1,0.36,1)_backwards] motion-reduce:animate-none"
                style={{ backgroundColor: color, animationDelay: `${delay}s` }}
              />
            ))}
            <div className="flex-1 bg-[#09090a]" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {metaEntries.map((entry, i) => (
              <div
                key={entry.label}
                className={cn(
                  "border-b border-[#09090a]/15 py-5 pr-6",
                  /* Vertical dividers on larger screens */
                  i > 0 && "sm:border-l sm:pl-6",
                  /* On mobile, no left border on first of each row */
                  i % 2 === 0 && "sm:border-l-0",
                  /* On lg, only first item has no left border */
                  i > 0 && "lg:border-l",
                  i === 0 && "lg:border-l-0",
                )}
              >
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7e8087]">
                  {entry.label}
                </p>
                <p className="text-[15px] font-medium leading-snug tracking-[-0.01em] text-[#09090a] [font-family:var(--font-dm-sans)]">
                  {entry.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
