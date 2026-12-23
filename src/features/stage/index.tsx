import { ViewTransition, type CSSProperties } from "react";
import { PLACES } from "./objects";
import { STORIES } from "./stories";
import { HEADING, LEAD, TABLE } from "./styles";
import { Showcase } from "./showcase";
import { ThingLink } from "./thing";

/** The front page: who I am, a table with one object per project, and a closer look at each of them. */
export function Stage() {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <section
        id="start"
        data-place="start"
        className="relative overflow-clip landscape:min-h-[max(100svh-2.5rem,35rem)] landscape:short:min-h-104 portrait:pb-28"
      >
        <header className="relative px-[4vw] pt-[clamp(2rem,8svh,5.5rem)] max-sm:px-5 portrait:pt-[max(1.75rem,5svh)]">
          <h1 className={HEADING}>I design and build web apps.</h1>
          <p className={`${LEAD} max-w-[52ch]`}>
            I’m Andreas Busk Mikkelsen, a frontend developer in Aarhus. Here are four things I’ve made.
            Pick one to see how it works.
          </p>
        </header>
        {/* Upright screens get two rows of two. */}
        <ul
          className={`${TABLE} bottom-[4.5svh] portrait:mx-auto portrait:grid portrait:max-w-3xl portrait:grid-cols-2 portrait:gap-y-4 portrait:px-2 portrait:pt-[3svh]`}
        >
          {STORIES.map(({ id, name, short }) => {
            const { left, width, foot } = PLACES[id];
            return (
              <li
                key={id}
                style={
                  {
                    "--left": `${left}%`,
                    "--width": `${width}%`,
                    "--foot": `${((foot - left) / width) * 100}%`,
                  } as CSSProperties
                }
                className="landscape:absolute landscape:top-[34%] landscape:left-(--left) landscape:w-(--width)"
              >
                <ThingLink
                  id={id}
                  travels="always"
                  thingClassName="portrait:mx-auto portrait:-mt-[2.5svh] portrait:w-[calc(min(50vw,23svh)*var(--ratio))]"
                  className="group block rounded-2xl outline-none"
                >
                  <span className="block text-center leading-snug landscape:absolute landscape:top-[97%] landscape:left-(--foot) landscape:w-max landscape:-translate-x-1/2 portrait:px-1">
                    <span className="inline-block rounded-md px-1 text-xl font-semibold tracking-[-0.01em] group-focus-visible:bg-ink group-focus-visible:text-white max-sm:text-lg">
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-200 ease-snap group-hover:bg-[length:100%_2px]">
                        {name}
                      </span>
                    </span>
                    <span className="block text-base max-sm:text-[0.9375rem] landscape:short:hidden">{short}</span>
                  </span>
                </ThingLink>
              </li>
            );
          })}
        </ul>
      </section>
      <Showcase />
    </ViewTransition>
  );
}
