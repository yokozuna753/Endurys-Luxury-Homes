import { useSyncExternalStore } from "react";

const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

export function subscribeToReducedMotion(onChange) {
  reducedMotionQuery.addEventListener("change", onChange);
  return () => reducedMotionQuery.removeEventListener("change", onChange);
}

export function getPrefersReducedMotion() {
  return reducedMotionQuery.matches;
}

// Unlike framer-motion's useReducedMotion, this follows a change while the page is open.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeToReducedMotion, getPrefersReducedMotion);
}
