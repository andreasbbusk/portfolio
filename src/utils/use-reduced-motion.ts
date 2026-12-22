import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const subscribeToNothing = () => () => {};

/**
 * For markup or styles that differ under reduced motion. The server can't know
 * the preference, so the first client render has to match the server's.
 */
export function useHydratedReducedMotion() {
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  return Boolean(useReducedMotion()) && hydrated;
}
