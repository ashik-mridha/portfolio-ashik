"use client";

/** Sends a custom event to Plausible when it is enabled; otherwise a no-op. */
export function track(event, props) {
  if (typeof window !== "undefined" && typeof window.plausible === "function") window.plausible(event, { props });
}
