"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        key={usePathname()}
        className="animate-in fade-in slide-in-from-bottom-[10px] blur-in-[6px] duration-420 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
      >
        {children}
      </div>
    </MotionConfig>
  );
}
