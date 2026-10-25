"use client";

import { useRef } from "react";
import { m, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";
import { cn } from "@/lib/utils";

/**
 * Glass card with gradient border, cursor-following spotlight and optional
 * 3D tilt. Spotlight/tilt are pointer-only and respect reduced motion.
 */
export function Card({ tilt = false, className, children, ...rest }) {
  const ref = useRef(null);
  const fine = useFinePointer();
  const { reduce } = useMotionPrefs();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 20 });
  const sry = useSpring(ry, { stiffness: 220, damping: 20 });
  const interactive = fine && !reduce;

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (tilt) {
      ry.set((px - 0.5) * 10);
      rx.set((0.5 - py) * 10);
    }
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <m.div
      ref={ref}
      onPointerMove={interactive ? onMove : undefined}
      onPointerLeave={interactive ? onLeave : undefined}
      style={tilt && interactive ? { rotateX: srx, rotateY: sry, transformPerspective: 900 } : undefined}
      className={cn(
        "glass gradient-border group relative overflow-hidden rounded-xl transition-shadow duration-300 hover:shadow-(--shadow-lift)",
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--primary) 18%, transparent), transparent 60%)",
        }}
      />
      <div className="relative">{children}</div>
    </m.div>
  );
}
