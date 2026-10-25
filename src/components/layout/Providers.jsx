"use client";

import { ThemeProvider } from "next-themes";
import { LazyMotion } from "framer-motion";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      <LazyMotion features={loadFeatures} strict>
        {children}
      </LazyMotion>
    </ThemeProvider>
  );
}
