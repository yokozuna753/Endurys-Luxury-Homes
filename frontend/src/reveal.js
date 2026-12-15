import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "./reducedMotion";

const canObserveIntersections = typeof IntersectionObserver === "function";

function subscribeToPageVisibility(onChange) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

function getPageIsVisible() {
  return document.visibilityState === "visible";
}

function hasReachedViewport(elementTop) {
  return elementTop < window.innerHeight;
}

// Content is visible until the reveal is sure to run: the hidden start state
// (`scroll-animate`) is set only while the page is in front, reduced motion is
// off and the element is still below the screen. A hidden page gets no
// IntersectionObserver callbacks, so it shows the content instead of waiting.
export function useReveal() {
  const elementRef = useRef(null);
  const [phase, setPhase] = useState("shown");
  const prefersReducedMotion = usePrefersReducedMotion();
  const pageIsVisible = useSyncExternalStore(
    subscribeToPageVisibility,
    getPageIsVisible,
  );
  const canRunReveal =
    canObserveIntersections && !prefersReducedMotion && pageIsVisible;
  const isSettled = phase === "revealed" || phase === "inPlace";

  useLayoutEffect(() => {
    const element = elementRef.current;
    if (!element || isSettled || !canRunReveal) {
      return undefined;
    }

    const elementTop = element.getBoundingClientRect().top;
    if (hasReachedViewport(elementTop)) {
      setPhase("inPlace");
      return undefined;
    }

    setPhase("waiting");
    const observer = new IntersectionObserver(([entry]) => {
      if (hasReachedViewport(entry.boundingClientRect.top)) {
        setPhase("revealed");
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [isSettled, canRunReveal]);

  function revealClassName(animationClassName) {
    if (phase === "revealed") {
      return animationClassName;
    }
    const isWaitingToReveal = phase === "waiting" && canRunReveal;
    if (isWaitingToReveal) {
      return "scroll-animate";
    }
    return "";
  }

  return [elementRef, revealClassName];
}
