"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * Bauhaus Tri-Color Reading Progress Bar
 *
 * Fixed to the top of the viewport, shows reading progress through
 * the article. Uses a gradient of the three Bauhaus primary colors
 * (red → blue → yellow). Hidden for reduced-motion users.
 */
export function CaseStudyProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left motion-reduce:hidden"
      style={{
        scaleX,
        background:
          "linear-gradient(to right, #dd2f20, #264491 50%, #D4A72C)",
      }}
    />
  );
}
