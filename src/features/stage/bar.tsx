"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Collapsible, CollapsiblePanel } from "@ui-sdk/react/collapsible";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Logo } from "@/components/icons/logo";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, CONTACT_LINKS } from "@/features/contact/content";
import { cn } from "@/utils/cn";
import { STORIES, type Story } from "./stories";

type Panel = "menu" | "details";

type BarProps = {
  /** The section on screen: a story, "start" or "contact". */
  current: string;
  story: Story | undefined;
  step: number;
  onStep: (step: number) => void;
};

const DESTINATIONS = [
  { id: "start", name: "Start" },
  ...STORIES,
  { id: "contact", name: "Contact" },
];

/**
 * One bar for the whole page. It changes with the section behind it and opens
 * in place, so the pictures don't need controls or paragraphs of their own.
 */
export function Bar({ current, story, step, onStep }: BarProps) {
  const [panel, setPanel] = useState<Panel | null>(null);
  // Keeps the text in place while the panel closes.
  const [lastPanel, setLastPanel] = useState<Panel>("menu");
  const barRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const show = (next: Panel | null) => {
    setPanel(next);
    if (next) setLastPanel(next);
  };
  const toggle = (next: Panel) => show(panel === next ? null : next);

  // Details belong to a story, so they close where there is none.
  if (panel === "details" && !story) setPanel(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPanel("menu");
        setLastPanel("menu");
        menuButtonRef.current?.focus();
      }
      if (event.key === "Escape") setPanel(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setPanel(null);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const width = panel ? 460 : story ? 420 : current === "contact" ? 460 : 300;

  return (
    <Collapsible
      ref={barRef}
      open={panel !== null}
      onOpenChange={(open) => !open && setPanel(null)}
      style={{ width }}
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-30 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 overflow-hidden rounded-2xl bg-white text-[#19211e] shadow-[0_8px_36px_#0004] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <CollapsiblePanel
        id="bar-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-starting-style:h-0"
      >
        {lastPanel === "details" && story ? (
          <Details story={story} />
        ) : (
          <MenuList current={current} onPick={() => show(null)} />
        )}
      </CollapsiblePanel>
      <div className="flex h-14 items-center gap-1 p-1.5">
        <Button
          ref={menuButtonRef}
          variant="ghost"
          aria-label="Menu"
          aria-expanded={panel === "menu"}
          aria-controls="bar-panel"
          onClick={() => toggle("menu")}
          className="size-11 rounded-xl p-0"
        >
          <Logo className="size-5" />
        </Button>
        <div
          key={story ? "story" : current}
          className="flex min-w-0 flex-1 animate-in items-center gap-1 fade-in duration-300 motion-reduce:animate-none"
        >
          {story ? (
            <StoryControls
              story={story}
              step={step}
              onStep={onStep}
              isOpen={panel === "details"}
              onToggle={() => toggle("details")}
            />
          ) : current === "contact" ? (
            <ContactControls />
          ) : (
            <BarLink href={`#${STORIES[0].id}`} className="ml-auto">
              See the work
            </BarLink>
          )}
        </div>
      </div>
    </Collapsible>
  );
}

function StoryControls({
  story,
  step,
  onStep,
  isOpen,
  onToggle,
}: {
  story: Story;
  step: number;
  onStep: (step: number) => void;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const count = story.steps.length;
  return (
    <>
      <Button
        variant="ghost"
        aria-label="Previous"
        onClick={() => onStep((step + count - 1) % count)}
        className="size-11 rounded-xl p-0"
      >
        <ChevronLeft className="size-5" aria-hidden />
      </Button>
      <p
        aria-live="polite"
        className="min-w-0 flex-1 truncate text-center text-[15px] font-semibold"
      >
        {story.steps[step]}
      </p>
      <Button
        variant="ghost"
        aria-label="Next"
        onClick={() => onStep((step + 1) % count)}
        className="size-11 rounded-xl p-0"
      >
        <ChevronRight className="size-5" aria-hidden />
      </Button>
      <Button
        variant="ghost"
        aria-expanded={isOpen}
        aria-controls="bar-panel"
        onClick={onToggle}
        className={cn(
          "h-11 rounded-xl bg-[#19211e]/6 px-4 text-[15px] font-semibold",
          isOpen && "bg-[#19211e] text-white hover:bg-[#19211e] hover:text-white",
        )}
      >
        Details
      </Button>
    </>
  );
}

function ContactControls() {
  return (
    <>
      <BarLink href={`mailto:${CONTACT_EMAIL}`} className="min-w-0 flex-1 truncate">
        {CONTACT_EMAIL}
      </BarLink>
      <BarLink href="/cv.pdf" target="_blank">
        CV
      </BarLink>
    </>
  );
}

function BarLink({
  className,
  children,
  ...props
}: { href: string; target?: string; children: ReactNode; className?: string }) {
  return (
    <a
      className={cn(
        "flex h-11 items-center rounded-xl px-4 text-[15px] font-semibold transition-colors hover:bg-[#19211e]/6",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}

function Details({ story }: { story: Story }) {
  return (
    <div className="px-5 pt-5 pb-3">
      <p className="text-xl font-semibold tracking-tight">{story.name}</p>
      <p className="mt-2 text-[15px] leading-relaxed text-pretty text-[#4d5753]">
        {story.details}
      </p>
      <p className="mt-3 text-[15px] font-semibold">{story.tags.join(", ")}</p>
    </div>
  );
}

function MenuList({
  current,
  onPick,
}: {
  current: string;
  onPick: () => void;
}) {
  return (
    <nav aria-label="Main" className="p-1.5">
      {DESTINATIONS.map(({ id, name }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={onPick}
          aria-current={id === current ? "location" : undefined}
          className="block rounded-xl px-4 py-2.5 text-lg font-semibold tracking-tight transition-colors hover:bg-[#19211e]/6 aria-[current]:text-[#c63a1e]"
        >
          {name}
        </a>
      ))}
      <p className="mt-1 flex gap-4 border-t border-[#19211e]/10 px-4 pt-3 pb-1 text-[15px]">
        {CONTACT_LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 underline-offset-4 hover:underline"
          >
            {label}
          </a>
        ))}
      </p>
    </nav>
  );
}
