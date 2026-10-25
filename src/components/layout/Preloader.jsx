"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/lib/site";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

export const SEEN_KEY = "am-intro-seen";
const SHOW_MS = 1100;
const FADE_MS = 450;

/**
 * ~1.1s logo reveal on the first visit only; returning visitors skip it.
 * Pure CSS animation (no JS animation library) so it never competes with hydration.
 */
export function Preloader() {
  const [phase, setPhase] = useState("show"); // show | gone
  const { reduce } = useMotionPrefs();

  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    const quick = seen || reduce;
    // Visual exit is CSS-driven (globals.css); JS only records the visit and unmounts.
    const gone = setTimeout(() => {
      try {
        localStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setPhase("gone");
    }, quick ? 0 : SHOW_MS + FADE_MS);
    return () => clearTimeout(gone);
  }, [reduce]);

  if (phase === "gone") return null;

  return (
    <div
      data-preloader
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] grid place-items-center bg-bg"
    >
      <div className="flex flex-col items-center gap-5">
        <div style={{ animation: "pl-pop 0.6s cubic-bezier(0.34,1.56,0.64,1) both" }}>
          <Logo size={72} />
        </div>
        <p className="font-display text-lg font-semibold tracking-[0.3em] text-fg" aria-hidden="true">
          {site.name
            .toUpperCase()
            .split("")
            .map((ch, i) => (
              <span key={i} className="inline-block" style={{ animation: `pl-rise 0.3s ${0.15 + i * 0.045}s ease-out both` }}>
                {ch === " " ? " " : ch}
              </span>
            ))}
        </p>
        <div className="h-0.5 w-40 overflow-hidden rounded-full bg-line">
          <div
            className="h-full origin-left bg-gradient-to-r from-primary to-accent"
            style={{ animation: `pl-bar ${SHOW_MS - 150}ms ease-in-out both` }}
          />
        </div>
      </div>
    </div>
  );
}
