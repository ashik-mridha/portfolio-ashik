"use client";

import { useRef } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

/** Pulls its child slightly toward the cursor (desktop only). */
export function Magnetic({ children, strength = 0.3, className }) {
  const ref = useRef(null);
  const fine = useFinePointer();
  const { reduce } = useMotionPrefs();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const active = fine && !reduce;

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      ref={ref}
      onPointerMove={active ? move : undefined}
      onPointerLeave={active ? leave : undefined}
      style={active ? { x: sx, y: sy } : undefined}
      className={className ?? "inline-block"}
    >
      {children}
    </m.div>
  );
}
