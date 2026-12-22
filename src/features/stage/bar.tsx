"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Collapsible, CollapsiblePanel } from "@ui-sdk/react/collapsible";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Logo } from "@/components/icons/logo";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL, CONTACT_LINKS } from "@/features/contact/content";
import { cn } from "@/utils/cn";
import { STORIES, type Story } from "./stories";

type BarProps = {
  /** The section on screen: a story, "start" or "contact". */
  current: string;
  /** The story whose picture the bar controls. */
  story?: Story;
  step?: number;
  onStep?: (step: number) => void;
};

const BAR_LINK =
  "flex h-11 items-center rounded-xl px-4 text-[15px] font-semibold transition-colors hover:bg-[#19211e]/6";

const DESTINATIONS = [
  { id: "start", name: "Start", href: "/#start" },
  ...STORIES.map(({ id, name }) => ({ id, name, href: `/${id}` })),
  { id: "contact", name: "Contact", href: "/#contact" },
];

/**
 * One bar for the whole page. It holds the one control the section behind it
 * needs, and the logo opens the menu.
 */
export function Bar({ current, story, step = 0, onStep }: BarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen(true);
        menuButtonRef.current?.focus();
      }
      if (event.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!barRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <Collapsible
      ref={barRef}
      open={isOpen}
      onOpenChange={setIsOpen}
      style={{ width: current === "contact" ? 460 : 340 }}
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-30 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 overflow-hidden rounded-2xl bg-white text-[#19211e] shadow-[0_8px_36px_#0004] transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      <CollapsiblePanel
        id="bar-panel"
        className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-starting-style:h-0"
      >
        <MenuList current={current} onPick={() => setIsOpen(false)} />
      </CollapsiblePanel>
      <div className="flex h-14 items-center gap-1 p-1.5">
        <Button
          ref={menuButtonRef}
          variant="ghost"
          aria-label="Menu"
          aria-expanded={isOpen}
          aria-controls="bar-panel"
          onClick={() => setIsOpen(!isOpen)}
          className="size-11 rounded-xl p-0"
        >
          <Logo className="size-5" />
        </Button>
        <div
          key={current}
          className="flex min-w-0 flex-1 animate-in items-center gap-1 fade-in duration-300 motion-reduce:animate-none"
        >
          {story && onStep ? (
            <StoryControl story={story} step={step} onStep={onStep} />
          ) : current === "contact" ? (
            <ContactControls />
          ) : current === "start" ? (
            <BarLink href={`#${STORIES[0].id}`} className="ml-auto">
              See the work
            </BarLink>
          ) : (
            <Link href={`/#${current}`} className={cn(BAR_LINK, "ml-auto")}>
              Back to all work
            </Link>
          )}
        </div>
      </div>
    </Collapsible>
  );
}

function StoryControl({
  story: { steps },
  step,
  onStep,
}: {
  story: Story;
  step: number;
  onStep: (step: number) => void;
}) {
  if (!steps) {
    return (
      <Button
        variant="ghost"
        aria-pressed={step === 1}
        onClick={() => onStep(1 - step)}
        className="ml-auto h-11 rounded-xl px-4 text-[15px] font-semibold aria-pressed:bg-[#19211e] aria-pressed:text-white"
      >
        Slow the server
      </Button>
    );
  }
  return (
    <>
      <Button
        variant="ghost"
        aria-label="Previous"
        onClick={() => onStep((step + steps.length - 1) % steps.length)}
        className="size-11 rounded-xl p-0"
      >
        <ChevronLeft className="size-5" aria-hidden />
      </Button>
      <p
        aria-live="polite"
        className="min-w-0 flex-1 truncate text-center text-[15px] font-semibold"
      >
        {steps[step]}
      </p>
      <Button
        variant="ghost"
        aria-label="Next"
        onClick={() => onStep((step + 1) % steps.length)}
        className="size-11 rounded-xl p-0"
      >
        <ChevronRight className="size-5" aria-hidden />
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
      className={cn(BAR_LINK, className)}
      {...props}
    >
      {children}
    </a>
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
      {DESTINATIONS.map(({ id, name, href }) => (
        <Link
          key={id}
          href={href}
          onClick={onPick}
          aria-current={id === current ? "location" : undefined}
          className="block rounded-xl px-4 py-2.5 text-lg font-semibold tracking-tight transition-colors hover:bg-[#19211e]/6 aria-[current]:text-[#c63a1e]"
        >
          {name}
        </Link>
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
