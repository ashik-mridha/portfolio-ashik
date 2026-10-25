"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { TOAST_HOST_EVENT } from "@/lib/events";

// Non-critical, interaction-driven UI: loaded after hydration to keep the initial bundle small.
const MouseGlow = dynamic(() => import("./MouseGlow"), { ssr: false });
const CustomCursor = dynamic(() => import("@/components/animations/CustomCursor").then((m) => m.CustomCursor), { ssr: false });
const BackToTop = dynamic(() => import("./BackToTop").then((m) => m.BackToTop), { ssr: false });
const StickyCTA = dynamic(() => import("./StickyCTA").then((m) => m.StickyCTA), { ssr: false });
const CommandPalette = dynamic(() => import("./CommandPalette").then((m) => m.CommandPalette), { ssr: false });
const ToastHost = dynamic(() => import("./ToastHost"), { ssr: false });

// Mounts the toast region only once a toast has been requested.
function ToastGate() {
  const [needed, setNeeded] = useState(false);
  useEffect(() => {
    const on = () => setNeeded(true);
    window.addEventListener(TOAST_HOST_EVENT, on);
    return () => window.removeEventListener(TOAST_HOST_EVENT, on);
  }, []);
  return needed ? <ToastHost /> : null;
}

export function LazyLayers() {
  return (
    <>
      <MouseGlow />
      <CustomCursor />
      <BackToTop />
      <StickyCTA />
      <CommandPalette />
      <ToastGate />
    </>
  );
}
