"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-primary to-primary-2 text-white shadow-[0_8px_24px_-8px_var(--primary)] hover:shadow-[0_12px_32px_-8px_var(--primary)]",
  secondary: "glass text-fg hover:border-line-strong",
  ghost: "text-muted hover:text-fg hover:bg-fg/5",
};
const SIZES = {
  sm: "h-9 px-4 text-sm gap-2",
  md: "h-11 px-6 text-sm gap-2.5",
  lg: "h-13 px-8 text-base gap-3",
};

/** Button / link with a press ripple. Renders <a>/<Link> when `href` is set. */
export function Button({ variant = "primary", size = "md", href, external, icon, className, children, onClick, ...rest }) {
  const [ripples, setRipples] = useState([]);

  const onPointerDown = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Math.random();
    setRipples((rs) => [...rs, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
  };
  const drop = (id) => setRipples((rs) => rs.filter((r) => r.id !== id));

  const classes = cn(
    "relative inline-flex select-none items-center justify-center overflow-hidden rounded-full font-semibold",
    "transition-[transform,box-shadow,background-color,border-color,color] duration-200 active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  const inner = (
    <>
      {icon}
      <span className="relative z-10">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          onAnimationEnd={() => drop(r.id)}
          style={{ left: r.x - 20, top: r.y - 20, animation: "ripple 0.6s ease-out forwards" }}
          className="pointer-events-none absolute h-10 w-10 rounded-full bg-white/30"
        />
      ))}
    </>
  );

  if (href) {
    const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
    if (isExternal) {
      const newTab = /^https?:/.test(href);
      return (
        <a
          href={href}
          onClick={onClick}
          onPointerDown={onPointerDown}
          className={classes}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...rest}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} onPointerDown={onPointerDown} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} onPointerDown={onPointerDown} className={classes} {...rest}>
      {inner}
    </button>
  );
}
