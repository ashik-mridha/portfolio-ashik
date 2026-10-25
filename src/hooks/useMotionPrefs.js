"use client";

import { useReducedMotion } from "framer-motion";
import { useMediaQuery } from "./useMediaQuery";

/**
 * Wrapper around framer-motion's useReducedMotion.
 * - `reduce`: user asked for reduced motion -> disable/simplify everything.
 * - `lite`: reduce OR small screen -> skip heavy/decorative effects.
 */
export function useMotionPrefs() {
  const reduce = !!useReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");
  return { reduce, lite: reduce || small };
}
