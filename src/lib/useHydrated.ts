"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const noSubscribe = () => () => {};

/** False on the server and during hydration, true afterwards. */
export function useHydrated() {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}

/**
 * prefers-reduced-motion, reported only after hydration so the server HTML and
 * the first client render agree (motion's hook reads the media query at once).
 */
export function useReduced() {
  const reduce = useReducedMotion();
  return useHydrated() && reduce === true;
}
