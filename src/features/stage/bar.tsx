"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Logo } from "@/components/icons/logo";
import { useScrollController } from "@/features/loader/scroll-controller";
import { cn } from "@/utils/cn";
import { Menu } from "./menu";
import { STORIES } from "./stories";
import { PRESS } from "./styles";

/** The place across the middle of the screen: a story's id, "start", "about" or "contact". */
function usePlace(pathname: string) {
  const [seen, setSeen] = useState({ pathname: "", place: "" });

  useEffect(() => {
    const places = [...document.querySelectorAll<HTMLElement>("[data-place]")];
    const update = () => {
      // Measured, not read from the entries: a resize reports only what changed.
      const middle = window.innerHeight / 2;
      const element = places.findLast((item) => item.getBoundingClientRect().top <= middle);
      if (element) setSeen({ pathname, place: element.dataset.place! });
    };
    const observer = new IntersectionObserver(update, { rootMargin: "-50% 0px" });
    for (const place of places) observer.observe(place);
    return () => observer.disconnect();
  }, [pathname]);

  return seen.pathname === pathname ? seen.place : pathname.slice(1) || "start";
}

/** Links to a section of the page that is open glide there with the same weight as the wheel. */
function useGlidingLinks() {
  const { scrollTo, start } = useScrollController();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const href = (event.target as Element).closest("a")?.getAttribute("href");
      if (!href) return;
      const url = new URL(href, location.href);
      const target =
        url.origin === location.origin &&
        url.pathname === location.pathname &&
        document.getElementById(url.hash.slice(1) || "start");
      if (!target) return;
      // Leaving the menu starts scrolling again, which would cut this glide short.
      start();
      if (!scrollTo(target, { force: true, duration: 1.4 })) return;
      event.preventDefault();
      target.focus({ preventScroll: true });
      if (url.href !== location.href) history.pushState(null, "", url);
    };
    // Before the links' own handlers, which would jump.
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [scrollTo, start]);
}

/** Says where you are and takes you elsewhere. It looks the same on every page. */
export function Bar() {
  const pathname = usePathname();
  const place = usePlace(pathname);
  useGlidingLinks();
  const story = STORIES.find(({ id }) => id === place);
  const isInside = story && pathname !== "/";

  return (
    <nav
      aria-label="Main"
      className="site-bar fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex h-14 w-max -translate-x-1/2 items-center gap-0.5 rounded-2xl bg-white p-1.5 [font-family:var(--font-schibsted)] text-[15px] font-semibold text-ink shadow-[0_8px_36px_#0004] short:right-2 short:bottom-2 short:left-auto short:translate-x-0"
    >
      <Link
        href="/"
        aria-label="Front page"
        className={cn(
          "grid size-11 shrink-0 place-items-center rounded-xl hover:bg-ink/6 max-[23rem]:hidden",
          PRESS,
        )}
      >
        <Logo className="size-5" />
      </Link>
      {/* From inside a project, Projects goes back to that project's card. */}
      <Tab href={isInside ? `/#${story.id}` : "/#work"} isCurrent={Boolean(story)} isProject>
        {story && <span className="sr-only">Projects</span>}
        {/* All names share one spot, so the bar is as wide as the longest and never moves. */}
        <span className="grid justify-items-center">
          {[{ id: undefined, name: "Projects" }, ...STORIES].map(({ id, name }) => (
            <span
              key={name}
              aria-hidden={id !== story?.id}
              className={cn(
                "col-start-1 row-start-1 transition-opacity duration-150",
                id !== story?.id && "opacity-0",
              )}
            >
              {name}
            </span>
          ))}
        </span>
      </Tab>
      <Tab href="/about" isCurrent={place === "about"}>
        About
      </Tab>
      <Tab href="#contact" isCurrent={place === "contact"}>
        Contact
      </Tab>
      <Menu key={pathname} current={place} />
    </nav>
  );
}

function Tab({
  href,
  isCurrent,
  isProject,
  children,
}: {
  href: string;
  isCurrent: boolean;
  isProject?: boolean;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={isCurrent ? "location" : undefined}
      className={cn(
        "flex h-11 shrink-0 items-center rounded-xl px-3 whitespace-nowrap max-[23rem]:px-2 sm:px-4",
        PRESS,
        !isCurrent && "hover:bg-ink/6",
        isCurrent && (isProject ? "bg-deep text-white" : "bg-ground"),
      )}
    >
      {children}
    </Link>
  );
}
