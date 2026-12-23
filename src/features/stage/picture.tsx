"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { SCENES } from "./scenes";
import { STORIES, type StoryId } from "./stories";
import { PRESS } from "./styles";

/** A story's drawing, with what it shows and the control that changes it above. */
export function Picture({ id }: { id: StoryId }) {
  const { steps, firstStep, caption } = STORIES.find((story) => story.id === id)!;
  const [step, setStep] = useState(firstStep);
  const Scene = SCENES[id];

  return (
    <div>
      <div className="relative mb-[6svh] px-[2.4vw] in-[#picture]:px-[4vw] max-sm:px-4 max-sm:in-[#picture]:px-5">
        <p className="mb-5 max-w-[44ch] text-lg text-pretty">{caption}</p>
        {steps ? (
          <div className="flex h-12 w-64 items-center rounded-xl bg-white p-1 text-ink">
            <Button
              variant="ghost"
              aria-label="Previous"
              onClick={() => setStep((step + steps.length - 1) % steps.length)}
              className={cn("size-10 rounded-lg p-0", PRESS)}
            >
              <ChevronLeft className="size-5" aria-hidden />
            </Button>
            <p aria-live="polite" className="flex-1 truncate text-center font-semibold">
              {steps[step]}
            </p>
            <Button
              variant="ghost"
              aria-label="Next"
              onClick={() => setStep((step + 1) % steps.length)}
              className={cn("size-10 rounded-lg p-0", PRESS)}
            >
              <ChevronRight className="size-5" aria-hidden />
            </Button>
          </div>
        ) : (
          <Button
            aria-pressed={step === 1}
            onClick={() => setStep(1 - step)}
            className={cn(
              "h-12 rounded-xl bg-white px-5 text-base font-semibold text-ink hover:bg-white/85 aria-pressed:bg-picked",
              PRESS,
            )}
          >
            Slow the server
          </Button>
        )}
      </div>
      <Scene step={step} onStep={setStep} />
    </div>
  );
}
