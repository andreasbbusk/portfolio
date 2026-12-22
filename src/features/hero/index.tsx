import { heroCopy } from "@/features/hero/content";
import {
  heroEnterClass,
  homepageSansFontClass,
  homepagePrimaryButtonClass,
  homepageSecondaryButtonClass,
  homepageSectionClass,
  homepageShellClass,
} from "@/features/styles";
import { cn } from "@/utils/cn";

export function HeroSection() {
  return (
    <section
      className={cn(
        homepageSectionClass,
        "pt-[clamp(72px,8.5vw,136px)] pb-[calc(132px+env(safe-area-inset-bottom))] md:pb-[clamp(88px,10vw,160px)]",
      )}
    >
      <div className={homepageShellClass}>
        <div className="grid gap-[clamp(26px,2.9vw,46px)]">
          <p
            className={cn(
              heroEnterClass,
              "slide-in-from-bottom-5 duration-600",
              "inline-flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.14em] text-[#7e8087]",
            )}
          >
            <span
              aria-hidden="true"
              className="size-[7px] shrink-0 bg-[#dd2f20]"
            />
            Web Developer Portfolio
          </p>
          <h1
            className={cn(
              heroEnterClass,
              "slide-in-from-bottom-10 duration-700 delay-100",
              homepageSansFontClass,
              "text-balance text-[clamp(32px,6.1vw,72px)] leading-[1.04] tracking-[-0.033em] font-semibold",
            )}
          >
            {heroCopy.headline}
          </h1>
          {heroCopy.subheadlineLines.length > 0 ? (
            <p
              className={cn(
                heroEnterClass,
                "slide-in-from-bottom-5 duration-600 delay-250",
                homepageSansFontClass,
                "text-[clamp(16px,2vw,32px)] leading-[1.08] tracking-[-0.02em]",
              )}
            >
              {heroCopy.subheadlineLines.map((line, index) => (
                <span key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
          ) : null}
        </div>
        <div
          className={cn(
            heroEnterClass,
            "slide-in-from-bottom-5 duration-600 delay-400",
            "mt-[clamp(38px,4.8vw,72px)] flex flex-col gap-3 md:flex-row md:items-center md:gap-5",
          )}
        >
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {heroCopy.ctas.map((cta, index) => (
              <a
                key={cta.label}
                href={cta.href}
                target={cta.external ? "_blank" : undefined}
                rel={cta.external ? "noreferrer noopener" : undefined}
                className={cn(
                  index === 0
                    ? homepagePrimaryButtonClass
                    : homepageSecondaryButtonClass,
                  "h-[46px] min-w-[102px] rounded-xl px-5 text-[0.98rem] font-medium md:h-[50px] md:px-6",
                )}
              >
                {cta.label}
              </a>
            ))}
          </div>
          <div
            className="flex min-w-0 flex-1 h-[2px] overflow-hidden"
            aria-hidden="true"
          >
            <div className="w-7 bg-[#dd2f20]" />
            <div className="w-7 bg-[#264491]" />
            <div className="w-7 bg-[#D4A72C]" />
            <div className="flex-1 bg-[#09090a]" />
          </div>
        </div>
      </div>
    </section>
  );
}
