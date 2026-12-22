"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useScrollController } from "@/features/loader/scroll-controller";

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const scrollController = useScrollController();
  const pathname = usePathname();

  // Lenis keeps gliding after the wheel stops and would write the old page's
  // position over the scroll-to-top (or back/forward restore) of the new one.
  useLayoutEffect(() => {
    lenisRef.current?.reset();
  }, [pathname]);

  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Don't initialize Lenis if user prefers reduced motion
    if (prefersReducedMotion) {
      return;
    }

    // Initialize Lenis with slow, buttery configuration
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.90,
      touchMultiplier: 2,
      infinite: false,
    });

    scrollController.setLenisInstance(lenisRef.current);

    // Start the requestAnimationFrame loop
    function handleAnimationFrame(time: number) {
      lenisRef.current?.raf(time);
      animationFrameRef.current = requestAnimationFrame(handleAnimationFrame);
    }

    animationFrameRef.current = requestAnimationFrame(handleAnimationFrame);

    // Cleanup on unmount
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      lenisRef.current?.destroy();
      lenisRef.current = null;
      scrollController.setLenisInstance(null);
    };
  }, [scrollController]);

  return null;
}
