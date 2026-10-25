"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

/** Soft spotlight that follows the cursor. Updates CSS vars in rAF (no re-render). */
export default function MouseGlow() {
  const ref = useRef(null);
  const fine = useFinePointer();
  const { reduce } = useMotionPrefs();
  const enabled = fine && !reduce;

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const move = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty("--gx", `${e.clientX}px`);
        ref.current?.style.setProperty("--gy", `${e.clientY}px`);
        ref.current?.style.setProperty("opacity", "1");
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(420px circle at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--primary) 14%, transparent), transparent 60%)",
      }}
    />
  );
}
