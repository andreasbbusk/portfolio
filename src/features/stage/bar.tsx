"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useScrollController } from "@/features/loader/scroll-controller";
import { cn } from "@/utils/cn";
import { Menu } from "./menu";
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
  const tabs = [
    // The front page is the table with the projects, and their pages belong to it.
    { name: "Projects", href: "/", isCurrent: place !== "about" && place !== "contact" },
    { name: "About", href: "/about", isCurrent: place === "about" },
    { name: "Contact", href: "#contact", isCurrent: place === "contact" },
  ];

  return (
    <nav
      aria-label="Main"
      className="site-bar fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex h-14 w-max -translate-x-1/2 items-center gap-0.5 rounded-2xl bg-white p-1.5 [font-family:var(--font-figtree)] text-base font-semibold text-ink shadow-[0_8px_32px_#16202a38] short:right-2 short:bottom-2 short:left-auto short:translate-x-0"
    >
      {tabs.map(({ name, href, isCurrent }) => (
        <Link
          key={name}
          href={href}
          aria-current={isCurrent ? "location" : undefined}
          className={cn(
            "flex h-11 items-center rounded-xl px-3 max-[20rem]:px-2 sm:px-4",
            PRESS,
            isCurrent ? "bg-ink text-white" : "hover:bg-ink/8",
          )}
        >
          {name}
        </Link>
      ))}
      <Menu key={pathname} current={pathname} />
    </nav>
  );
}
