"use client";

import { useEffect, useState } from "react";
import {
  Slider,
  SliderControl,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/utils/cn";

/** The line across every story. It writes --split, so moving it renders nothing else. */
export function SplitLine({ hasLabels }: { hasLabels: boolean }) {
  const [split, setSplit] = useState(58);

  useEffect(() => {
    document
      .querySelector<HTMLElement>("[data-stage]")
      ?.style.setProperty("--split", `${split}%`);
  }, [split]);

  const label = cn(
    "pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[15px] font-semibold transition-opacity duration-300",
    !hasLabels && "opacity-0",
  );

  return (
    <Slider
      value={split}
      onValueChange={(value) => setSplit(value)}
      className="pointer-events-none fixed inset-0 z-20"
    >
      <SliderControl className="h-full">
        <SliderTrack className="relative h-full">
          <SliderThumb
            aria-label="Line between what you see and how it works"
            className="group pointer-events-auto grid h-11 w-11 place-items-center pointer-fine:h-svh cursor-ew-resize"
          >
            <span className="pointer-events-none fixed inset-y-0 w-0.5 bg-white shadow-[0_0_0_0.5px_#0005]" />
            <span className="relative grid size-11 place-items-center rounded-full bg-white text-[#19211e] shadow-[0_2px_14px_#0004] transition-transform duration-150 group-hover:scale-105 group-active:scale-95 group-has-focus-visible:ring-3 group-has-focus-visible:ring-[#1c4ed0]">
              <MoveHorizontal className="size-5" aria-hidden />
              <span aria-hidden className={cn(label, "right-full mr-3 text-white")}>
                What you see
              </span>
              <span aria-hidden className={cn(label, "left-full ml-3")}>
                How it works
              </span>
            </span>
          </SliderThumb>
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}
