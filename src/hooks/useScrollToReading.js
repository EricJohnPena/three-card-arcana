import { useEffect, useRef } from "react";

export function useScrollToReading(readingVersion, hasReading) {
  const targetRef = useRef(null);

  const previousVersionRef = useRef(readingVersion);

  useEffect(() => {
    const versionChanged = previousVersionRef.current !== readingVersion;

    previousVersionRef.current = readingVersion;

    if (!hasReading || !versionChanged) {
      return;
    }

    const frameId = requestAnimationFrame(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      targetRef.current?.scrollIntoView?.({
        behavior: prefersReducedMotion ? "instant" : "smooth",
        block: "start",
      });
    });

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [readingVersion, hasReading]);

  return targetRef;
}
