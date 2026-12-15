import { useSyncExternalStore } from "react";
import { MotionGlobalConfig } from "framer-motion";

const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
);

function subscribe(onChange) {
  reducedMotionQuery.addEventListener("change", onChange);
  return () => reducedMotionQuery.removeEventListener("change", onChange);
}

function getPrefersReducedMotion() {
  return reducedMotionQuery.matches;
}

// Unlike framer-motion's useReducedMotion, this follows a change while the page is open.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, getPrefersReducedMotion);
}

// MotionConfig reducedMotion="user" is not enough: a photo still slides back after a drag,
// and one already on the page ignores a change of the setting.
export function stopFramerMotionWhenReduced() {
  const applySetting = () => {
    MotionGlobalConfig.skipAnimations = getPrefersReducedMotion();
  };

  applySetting();
  subscribe(applySetting);
}
