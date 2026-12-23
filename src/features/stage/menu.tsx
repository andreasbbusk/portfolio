"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
} from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog";
import { Menu as MenuIcon, Search } from "lucide-react";
import { useScrollController } from "@/features/loader/scroll-controller";
import { cn } from "@/utils/cn";
import { GROUPS, PLACES, type Place } from "./places";
import { SCENES } from "./scenes";
import { ContactScene } from "./scenes/contact";
import { TimelineScene } from "./scenes/timeline";
import { STORIES, type Story } from "./stories";
import { PRESS } from "./styles";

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

/** Every place on the site, with a picture of the one that is highlighted. */
export function Menu({ current }: { current: string }) {
  const [isOpen, setIsOpen] = useState(false);
  /** Opened with ⌘K, which should feel quicker than a click. */
  const [isQuick, setIsQuick] = useState(false);
  const scroll = useScrollController();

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
        className={cn(
          "grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl hover:bg-ink/6",
          PRESS,
        )}
      >
        <MenuIcon className="size-5" aria-hidden />
      </DialogTrigger>
      <DialogBackdrop
        className="fixed inset-0 z-40 bg-ink/45 transition-opacity duration-250 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:opacity-0"
      />
      <DialogContent
        ref={measureBar}
        // Everything about the morph follows this one duration. Closing takes two thirds of it.
        className={cn(
          "fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 mx-auto w-[min(60rem,calc(100vw-1rem))] overflow-hidden rounded-3xl bg-white [font-family:var(--font-schibsted)] text-ink outline-none group/panel [clip-path:inset(0_round_1.5rem)] [transition:clip-path_var(--open)_var(--ease-glide),opacity_100ms_ease] data-ending-style:opacity-0 data-ending-style:[clip-path:var(--bar)] data-ending-style:[transition:clip-path_calc(var(--open)*2/3)_var(--ease-glide),opacity_60ms_ease_calc(var(--open)*2/3-60ms)] data-starting-style:opacity-0 data-starting-style:[clip-path:var(--bar)]",
          isQuick ? "[--open:250ms]" : "[--open:420ms]",
        )}
      >
        <DialogTitle className="sr-only">Menu</DialogTitle>
        <Places
          current={current}
          onLeave={() => {
            setIsOpen(false);
            scroll.start();
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function Places({ current, onLeave }: { current: string; onLeave: () => void }) {
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState<string | null>(
    PLACES.some(({ id }) => id === current) ? current : PLACES[0].id,
  );
  const shown = PLACES.find(({ id }) => id === highlighted);

  return (
    <Command
      query={query}
      onQueryChange={setQuery}
      value={highlighted}
      onValueChange={setHighlighted}
      className="grid transition-opacity delay-[calc(var(--open)*0.38)] duration-[calc(var(--open)*0.48)] group-data-ending-style/panel:opacity-0 group-data-ending-style/panel:delay-0 group-data-ending-style/panel:duration-100 group-data-starting-style/panel:opacity-0 md:grid-cols-[1fr_1.05fr] [&_mark]:rounded-xs [&_mark]:bg-picked"
    >
      <div className="flex h-[min(40rem,calc(100svh-5rem))] min-w-0 flex-col">
        <div className="flex items-center gap-1 border-b border-ink/10 p-2">
          <Search className="mx-3 size-5 shrink-0" aria-hidden />
          <CommandInput
            aria-label="Search the site"
            placeholder="Where to?"
            className="h-11 min-w-0 flex-1 bg-transparent px-2 text-lg outline-none placeholder:text-ink/60"
          />
        </div>
        <CommandEmpty className="text-lg data-empty:p-6">Nothing here is called “{query}”.</CommandEmpty>
        <CommandList data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
          {GROUPS.map(({ label, places }) => (
            <CommandGroup key={label} className="pb-3">
              <CommandGroupLabel className="px-4 pt-3 pb-1.5 text-[15px] opacity-75">{label}</CommandGroupLabel>
              {places.map(({ id, name, short, href }) => (
                <CommandItem
                  key={id}
                  value={id}
                  label={name}
                  keywords={[short]}
                  render={
                    href.endsWith(".pdf") ? (
                      // oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label -- the item puts its label inside
                      <a href={href} onClick={onLeave} target="_blank" rel="noopener noreferrer" />
                    ) : (
                      <Link href={href} onClick={onLeave} />
                    )
                  }
                  className="flex min-h-12 w-full cursor-pointer items-center gap-4 rounded-xl px-4 py-2 text-left outline-none data-highlighted:bg-ink/7"
                >
                  <span className="min-w-0 flex-1">
                    <CommandItemText className="block text-lg leading-snug font-semibold tracking-[-0.01em]" />
                    <span className="block truncate text-[15px] opacity-75">{short}</span>
                  </span>
                  {id === current && (
                    <span className="rounded-md bg-picked px-2 py-0.5 text-sm font-semibold">
                      You are here
                    </span>
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </div>
      {shown && <Preview key={shown.id} place={shown} />}
    </Command>
  );
}

/** On the same ground as the page itself. */
function Preview({ place: { id, name, short } }: { place: Place }) {
  const story = STORIES.find((item) => item.id === id);
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none m-2 flex min-w-0 flex-col overflow-clip rounded-2xl p-7 max-md:hidden",
        story ? "bg-deep text-white" : "bg-ground",
      )}
    >
      <p className="text-4xl leading-none font-[560] tracking-[-0.04em]">{name}</p>
      <p className="mt-3 text-lg">{short}</p>
      <div className="-mx-7 my-auto">
        {story ? (
          <StoryPreview story={story} />
        ) : id === "about" || id === "cv" ? (
          <TimelineScene />
        ) : (
          <ContactScene />
        )}
      </div>
    </div>
  );
}

function StoryPreview({ story: { id, firstStep } }: { story: Story }) {
  const Scene = SCENES[id];
  return <Scene step={firstStep} onStep={() => {}} />;
}
