"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemText,
  CommandList,
  CommandPage,
  createCommandController,
} from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogContent, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog";
import { ArrowLeft, ArrowUpRight, ChevronRight, Menu as MenuIcon, Search } from "lucide-react";
import { useScrollController } from "@/features/loader/scroll-controller";
import { cn } from "@/utils/cn";
import { GROUPS, PLACES, type Place, type PlaceLink } from "./places";
import { SCENES } from "./scenes";
import { ContactScene } from "./scenes/contact";
import { TimelineScene } from "./scenes/timeline";
import { STORIES, type Story } from "./stories";
import { PRESS } from "./styles";

const ITEM =
  "flex min-h-12 w-full cursor-pointer items-center gap-4 rounded-xl px-4 py-2 text-left outline-none data-highlighted:bg-ink/7";

const isOutside = (href: string) => !href.startsWith("/") || href.endsWith(".pdf");

/** Every place on the site, two levels deep, with a picture of the one that is highlighted. */
export function Menu({ current }: { current: string }) {
  const [isOpen, setIsOpen] = useState(false);
  /** Opened or closed with a key, which should answer at once. */
  const [isInstant, setIsInstant] = useState(false);
  const scroll = useScrollController();

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open, { reason }) => {
        setIsOpen(open);
        setIsInstant(reason === "shortcut" || reason === "escape-key");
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
        className={cn(
          "fixed inset-0 z-40 bg-ink/45",
          !isInstant &&
            "transition-opacity duration-250 data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:opacity-0",
        )}
      />
      <DialogContent
        className={cn(
          "fixed inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-50 mx-auto w-[min(60rem,calc(100vw-1.5rem))] origin-bottom overflow-hidden rounded-3xl bg-white [font-family:var(--font-schibsted)] text-ink shadow-[0_24px_80px_#0006] outline-none",
          !isInstant &&
            "transition-[opacity,translate,scale] duration-250 ease-snap data-ending-style:translate-y-3 data-ending-style:scale-[0.97] data-ending-style:opacity-0 data-ending-style:duration-150 data-starting-style:translate-y-6 data-starting-style:scale-[0.96] data-starting-style:opacity-0",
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
  const [controller] = useState(() => createCommandController());
  const [pages, setPages] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [highlighted, setHighlighted] = useState<string | null>(
    PLACES.some(({ id }) => id === current) ? current : PLACES[0].id,
  );
  const open = PLACES.find(({ id }) => id === pages.at(-1));
  // A link's value starts with the id of its place.
  const shown = open ?? PLACES.find(({ id }) => id === highlighted?.split(" ")[0]);

  return (
    <Command
      controller={controller}
      pages={pages}
      onPagesChange={setPages}
      query={query}
      onQueryChange={setQuery}
      value={highlighted}
      onValueChange={setHighlighted}
      className="grid md:grid-cols-[1fr_1.05fr] [&_mark]:rounded-xs [&_mark]:bg-picked"
    >
      <div className="flex h-[min(37rem,calc(100svh-5rem))] min-w-0 flex-col">
        <div className="flex items-center gap-1 border-b border-ink/10 p-2">
          {open ? (
            <button
              type="button"
              onClick={() => controller.pop()}
              className={cn(
                "flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-ink/7 px-3 font-semibold hover:bg-ink/12",
                PRESS,
              )}
            >
              <ArrowLeft className="size-4" aria-label="Back from" />
              {open.name}
            </button>
          ) : (
            <Search className="mx-3 size-5 shrink-0" aria-hidden />
          )}
          <CommandInput
            aria-label="Search the site"
            placeholder={open ? "Search here" : "Where to?"}
            className="h-11 min-w-0 flex-1 bg-transparent px-2 text-lg outline-none placeholder:text-ink/60"
          />
        </div>
        <CommandEmpty className="text-lg data-empty:p-6">Nothing here is called “{query}”.</CommandEmpty>
        <CommandList data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
          <CommandPage>
            {GROUPS.map(({ label, places }) => (
              <Group key={label} label={label}>
                {places.map(({ id, name, short }) => (
                  <CommandItem key={id} value={id} label={name} keywords={[short]} page={id} className={ITEM}>
                    <span className="min-w-0 flex-1">
                      <CommandItemText className="block text-lg leading-snug font-semibold tracking-[-0.01em]" />
                      <span className="block truncate text-[15px] opacity-75">{short}</span>
                    </span>
                    {id === current && (
                      <span className="rounded-md bg-picked px-2 py-0.5 text-sm font-semibold">
                        You are here
                      </span>
                    )}
                    <ChevronRight className="size-5 opacity-60" aria-hidden />
                  </CommandItem>
                ))}
              </Group>
            ))}
            {/* Searching looks inside every place too. */}
            {query && (
              <Group label="Inside the pages">
                {PLACES.map((place) => (
                  <Links key={place.id} place={place} onLeave={onLeave} hasName />
                ))}
              </Group>
            )}
          </CommandPage>
          {PLACES.map((place) => (
            <CommandPage key={place.id} value={place.id}>
              <Links place={place} onLeave={onLeave} />
            </CommandPage>
          ))}
        </CommandList>
      </div>
      {shown && <Preview key={shown.id} place={shown} />}
    </Command>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <CommandGroup className="pb-3">
      <CommandGroupLabel className="px-4 pt-3 pb-1.5 text-[15px] opacity-75">{label}</CommandGroupLabel>
      {children}
    </CommandGroup>
  );
}

function Links({
  place,
  onLeave,
  hasName,
}: {
  place: Place;
  onLeave: () => void;
  hasName?: boolean;
}) {
  return place.links.map(({ label, href }: PlaceLink) => (
    <CommandItem
      key={href}
      value={`${place.id} ${hasName ? "found" : "listed"} ${href}`}
      label={label}
      render={
        isOutside(href) ? (
          // oxlint-disable-next-line jsx-a11y/anchor-has-content, jsx-a11y/control-has-associated-label -- the item puts its label inside
          <a href={href} onClick={onLeave} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer" />
        ) : (
          <Link href={href} onClick={onLeave} />
        )
      }
      className={ITEM}
    >
      <CommandItemText className="min-w-0 flex-1 truncate text-lg font-semibold tracking-[-0.01em]" />
      {hasName && <span className="shrink-0 text-[15px] opacity-75">{place.name}</span>}
      {isOutside(href) && <ArrowUpRight className="size-5 shrink-0 opacity-60" aria-hidden />}
    </CommandItem>
  ));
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
        ) : id === "about" ? (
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
