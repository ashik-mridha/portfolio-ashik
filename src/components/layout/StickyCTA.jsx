"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { FiMessageSquare } from "react-icons/fi";

/** Mobile-only "Let's talk" pill: after the hero, hidden while the contact section is on screen. */
export function StickyCTA() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setPastHero(y > 600));

  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtContact(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  const show = pathname === "/" && pastHero && !atContact;
  return (
    <AnimatePresence>
      {show && (
        <m.a
          href="#contact"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-5 left-4 z-40 flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-primary to-primary-2 px-5 text-sm font-semibold text-white shadow-lg md:hidden"
        >
          <FiMessageSquare aria-hidden="true" /> Let&apos;s talk
        </m.a>
      )}
    </AnimatePresence>
  );
}
