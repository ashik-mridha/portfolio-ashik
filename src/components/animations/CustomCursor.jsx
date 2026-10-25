"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary, [data-cursor]";

/** Desktop-only ring that follows the pointer and grows over interactive elements. */
export function CustomCursor() {
  const fine = useFinePointer();
  const { reduce } = useMotionPrefs();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [shown, setShown] = useState(false);
  const enabled = fine && !reduce;

  useEffect(() => {
    if (!enabled) return;
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setShown(true);
      setHover(!!e.target.closest?.(INTERACTIVE));
    };
    const leave = () => setShown(false);
    const down = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <m.div
        aria-hidden="true"
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed left-0 top-0 z-[90]"
      >
        <m.div
          animate={{ scale: down ? 0.8 : hover ? 1.8 : 1, opacity: shown ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className="-ml-4 -mt-4 h-8 w-8 rounded-full border border-primary-text/70 bg-primary/10"
        />
      </m.div>
      <m.div
        aria-hidden="true"
        style={{ x, y }}
        className="pointer-events-none fixed left-0 top-0 z-[90]"
      >
        <div className={`-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-accent transition-opacity ${shown ? "opacity-100" : "opacity-0"}`} />
      </m.div>
    </>
  );
}
