"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCENES } from "./scenes";
import { STORIES, type StoryId } from "./stories";

/** A story's drawing, with the control that changes it right below. */
export function Picture({ id }: { id: StoryId }) {
  const { steps, firstStep } = STORIES.find((story) => story.id === id)!;
  const [step, setStep] = useState(firstStep);
  const Scene = SCENES[id];

  return (
    <div className="depth-picture">
      <Scene step={step} onStep={setStep} />
      <div className="relative mt-[8svh] px-[4vw] max-sm:px-5">
        {steps ? (
          <div className="flex h-12 w-64 items-center rounded-xl bg-white p-1 text-[#19211e]">
            <Button
              variant="ghost"
              aria-label="Previous"
              onClick={() => setStep((step + steps.length - 1) % steps.length)}
              className="size-10 rounded-lg p-0"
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
              className="size-10 rounded-lg p-0"
            >
              <ChevronRight className="size-5" aria-hidden />
            </Button>
          </div>
        ) : (
          <Button
            aria-pressed={step === 1}
            onClick={() => setStep(1 - step)}
            className="h-12 rounded-xl bg-white px-5 text-base font-semibold text-[#19211e] hover:bg-white/85 aria-pressed:bg-[#ffd34d]"
          >
            Slow the server
          </Button>
        )}
      </div>
    </div>
  );
}
