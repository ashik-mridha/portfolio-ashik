"use client";

import { m } from "framer-motion";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const EASE = [0.22, 1, 0.36, 1];

/** Fade/slide-up once when scrolled into view. Reduced motion -> plain fade. */
export function Reveal({ children, delay = 0, y = 24, x = 0, className, as = "div", ...rest }) {
  const { reduce } = useMotionPrefs();
  const Comp = m[as] ?? m.div;
  return (
    <Comp
      initial={{ opacity: 0, y: reduce ? 0 : y, x: reduce ? 0 : x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduce ? 0.2 : 0.7, delay: reduce ? 0 : delay, ease: EASE }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Parent that staggers its <StaggerItem> children when in view. */
export function Stagger({ children, gap = 0.08, className, as = "div", ...rest }) {
  const { reduce } = useMotionPrefs();
  const Comp = m[as] ?? m.div;
  return (
    <Comp
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : gap } } }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({ children, y = 24, className, as = "div", ...rest }) {
  const { reduce } = useMotionPrefs();
  const Comp = m[as] ?? m.div;
  return (
    <Comp
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : y },
        show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.6, ease: EASE } },
      }}
      className={className}
      {...rest}
    >
      {children}
    </Comp>
  );
}
