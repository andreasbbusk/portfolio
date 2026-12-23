"use client";

import Link from "next/link";
import { useState, type KeyboardEvent } from "react";
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";
import { Menu as MenuIcon, X } from "lucide-react";
import { useScrollController } from "@/features/loader/scroll-controller";
import { cn } from "@/utils/cn";
import { STORIES } from "./stories";
import { PRESS } from "./styles";
import { ThingLink } from "./thing";

/** Gives the panel the outline of the bar, which it grows out of and back into. */
function measureBar(panel: HTMLElement | null) {
  const bar = document.querySelector(".site-bar")?.getBoundingClientRect();
  if (!panel || !bar) return;
  // The panel's own rect is still relative to the bar here, but it opens centred, `bottom` from the edge.
  const side = (document.documentElement.clientWidth - panel.offsetWidth) / 2;
  const bottom = innerHeight - parseFloat(getComputedStyle(panel).bottom);
  const sides = [
    bar.top - (bottom - panel.offsetHeight),
    side + panel.offsetWidth - bar.right,
    bottom - bar.bottom,
    bar.left - side,
  ];
  panel.style.setProperty("--bar", `inset(${sides.map((inset) => `${inset}px`).join(" ")} round 1rem)`);
}

/** The arrows go to the nearest place that way, and a letter to the next name that starts with it. */
function moveFocus(event: KeyboardEvent<HTMLElement>) {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const links = [...event.currentTarget.querySelectorAll("a")];
  const index = links.indexOf(document.activeElement as HTMLAnchorElement);
  const after = [...links.slice(index + 1), ...links.slice(0, index + 1)];
  const centre = (link: Element) => {
    const { x, y, width, height } = link.getBoundingClientRect();
    return { x: x + width / 2, y: y + height / 2 };
  };
  let next: HTMLAnchorElement | undefined;
  if (event.key === "ArrowRight") next = after[0];
  else if (event.key === "ArrowLeft") next = links.at(index < 0 ? -1 : index - 1);
  else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    const way = event.key === "ArrowDown" ? 1 : -1;
    const from = centre(links[Math.max(index, 0)]);
    const distance = (link: Element) => {
      const to = centre(link);
      // Rows first, then whatever is closest along the row.
      return Math.abs(to.y - from.y) * 10 + Math.abs(to.x - from.x);
    };
    next = links
      .filter((link) => (centre(link).y - from.y) * way > 10)
      .toSorted((a, b) => distance(a) - distance(b))[0];
  } else if (event.key.length === 1) {
    next = after.find((link) => link.textContent.trim().toLowerCase().startsWith(event.key.toLowerCase()));
  } else return;
  if (!next) return;
  event.preventDefault();
  next.focus();
}

/** The table from the front page, small enough to carry along, and the three other places. */
export function Menu({ current }: { current: string }) {
  const [isOpen, setIsOpen] = useState(false);
  /** Opened with ⌘K, which should feel quicker than a click. */
  const [isQuick, setIsQuick] = useState(false);
  const scroll = useScrollController();
  const leave = () => {
    setIsOpen(false);
    scroll.start();
  };
  const link = cn("flex h-11 items-center rounded-xl px-3 whitespace-nowrap hover:bg-ink/8 max-[23rem]:px-2 sm:px-4", PRESS);

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open, { reason }) => {
        setIsOpen(open);
        if (open) setIsQuick(reason === "shortcut");
        // Smooth scrolling would move the page behind the menu.
        if (open) scroll.stop();
        else scroll.start();
      }}
    >
      <DialogTrigger
        shortcut="mod+k"
        aria-label="Menu"
        className={cn("grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl hover:bg-ink/8", PRESS)}
      >
        <MenuIcon className="size-5" aria-hidden />
      </DialogTrigger>
      <DialogBackdrop className="fixed inset-0 z-40 bg-ink/45 transition-opacity duration-250 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:opacity-0" />
      <DialogContent
        ref={measureBar}
        initialFocus={() =>
          document.querySelector<HTMLElement>("[data-tile][aria-current]") ??
          document.querySelector<HTMLElement>("[data-tile]")
        }
        onKeyDown={moveFocus}
        // Everything about the morph follows this one duration. Closing takes two thirds of it.
        className={cn(
          "fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 mx-auto max-h-[calc(100svh-2.5rem)] w-[min(56rem,calc(100vw-1rem))] overflow-x-clip overflow-y-auto overscroll-contain rounded-3xl bg-white [font-family:var(--font-figtree)] text-ink outline-none group/panel [clip-path:inset(0_round_1.5rem)] [transition:clip-path_var(--open)_var(--ease-glide),opacity_100ms_ease] data-ending-style:opacity-0 data-ending-style:[clip-path:var(--bar)] data-ending-style:[transition:clip-path_calc(var(--open)*2/3)_var(--ease-glide),opacity_60ms_ease_calc(var(--open)*2/3-60ms)] data-starting-style:opacity-0 data-starting-style:[clip-path:var(--bar)] short:bottom-2",
          isQuick ? "[--open:250ms]" : "[--open:420ms]",
        )}
      >
        <DialogTitle className="sr-only">Menu</DialogTitle>
        <div
          data-lenis-prevent
          className="p-2 transition-opacity delay-[calc(var(--open)*0.3)] duration-[calc(var(--open)*0.5)] group-data-ending-style/panel:opacity-0 group-data-ending-style/panel:delay-0 group-data-ending-style/panel:duration-100 group-data-starting-style/panel:opacity-0"
        >
          <ul className="grid grid-cols-4 gap-2 max-sm:grid-cols-2">
            {STORIES.map(({ id, name }) => (
              <li key={id}>
                <ThingLink
                  id={id}
                  data-tile
                  onClick={leave}
                  aria-current={current === `/${id}` ? "page" : undefined}
                  thingClassName="mx-auto mb-auto w-[calc((var(--tile)-3.25rem)*var(--ratio))]"
                  className="group flex h-(--tile) flex-col [--tile:clamp(9rem,31svh,17rem)] rounded-2xl bg-ground pb-3 text-center outline-none hover:bg-ground-hover focus-visible:inset-ring-3 focus-visible:inset-ring-ink sm:[--tile:17rem] short:[--tile:min(17rem,100svh-6.5rem)]"
                >
                  <span className="mx-auto block rounded-lg px-2.5 py-0.5 text-lg font-semibold tracking-[-0.01em] group-aria-[current]:bg-ink group-aria-[current]:text-white">
                    {name}
                  </span>
                </ThingLink>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-center gap-0.5 font-semibold">
            <Link href="/about" onClick={leave} className={link}>
              About
            </Link>
            <Link href="#contact" onClick={leave} className={link}>
              Contact
            </Link>
            <a href="/cv.pdf" onClick={leave} target="_blank" rel="noopener noreferrer" className={link}>
              Download CV
            </a>
            <DialogClose
              aria-label="Close menu"
              className={cn("grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-ink/8", PRESS)}
            >
              <X className="size-5" aria-hidden />
            </DialogClose>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
