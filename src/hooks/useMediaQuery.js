"use client";

import { useSyncExternalStore } from "react";

/** SSR-safe media query hook (returns `fallback` on the server). */
export function useMediaQuery(query, fallback = false) {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", notify);
      return () => mq.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

/** True only for mouse-like devices (not touch). */
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)");
