"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { FiCommand, FiDownload, FiFileText, FiMenu, FiX } from "react-icons/fi";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { track } from "@/lib/analytics";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { navItems, site } from "@/lib/site";
import { OPEN_PALETTE_EVENT } from "@/lib/events";

const SECTION_IDS = navItems.map((n) => n.id);
const hrefFor = (id) => (id === "home" ? "/" : `/#${id}`);

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const spy = useScrollSpy(SECTION_IDS, isHome);
  const active = isHome ? spy : pathname.startsWith("/projects") ? "projects" : null;

  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 120 && !open);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <m.header
      animate={{ y: hidden ? "-120%" : 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed inset-x-0 top-3 z-50 px-3 sm:px-6"
    >
      <nav
        aria-label="Primary"
        className="glass backdrop-blur-xl mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-full pl-3 pr-2 sm:h-16 sm:pl-4"
      >
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name} - home`}>
          <Logo size={40} priority />
          <span className="hidden font-display text-base font-bold sm:block">{site.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <Link
                href={hrefFor(item.id)}
                aria-current={active === item.id ? "true" : undefined}
                className={`relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === item.id ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {active === item.id && (
                  <m.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary/15 ring-1 ring-primary/30"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            aria-label="Open command palette"
            className="glass hidden h-10 items-center gap-2 rounded-full px-3 text-xs font-medium text-muted transition-colors hover:text-fg sm:flex"
          >
            <FiCommand aria-hidden="true" size={14} />
            <span>K</span>
          </button>
          <ThemeToggle />
          <div className="flex items-center gap-1.5">
            <Button
              href={site.resume.viewUrl}
              size="sm"
              icon={<FiFileText aria-hidden="true" />}
              aria-label="View resume (opens in a new tab)"
              title="View resume"
              onClick={() => track("Resume", { action: "view", source: "navbar" })}
              className="hidden !px-3 md:inline-flex xl:!px-4"
            >
              <span className="hidden xl:inline">Resume</span>
            </Button>
            <a
              href={site.resume.downloadUrl}
              aria-label="Download CV"
              title="Download CV"
              onClick={() => track("Resume", { action: "download", source: "navbar" })}
              className="glass hidden h-9 w-9 place-items-center rounded-full text-muted transition-[transform,color] hover:text-primary-text motion-safe:hover:-translate-y-0.5 md:grid"
            >
              <FiDownload aria-hidden="true" size={16} />
            </a>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
          >
            {open ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass backdrop-blur-xl mx-auto mt-2 max-w-6xl rounded-3xl bg-surface-strong p-3 lg:hidden"
          >
            <m.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
            >
              {navItems.map((item) => (
                <m.li
                  key={item.id}
                  variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }}
                >
                  <Link
                    href={hrefFor(item.id)}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className={`block rounded-2xl px-4 py-3 text-base font-medium ${
                      active === item.id ? "bg-primary/15 text-fg" : "text-muted hover:bg-fg/5 hover:text-fg"
                    }`}
                  >
                    {item.label}
                  </Link>
                </m.li>
              ))}
              <m.li variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0 } }} className="mt-2 flex gap-2">
                <Button
                  href={site.resume.viewUrl}
                  className="flex-1"
                  icon={<FiFileText aria-hidden="true" />}
                  onClick={() => track("Resume", { action: "view", source: "mobile-menu" })}
                >
                  Resume
                  <span className="sr-only"> (opens in a new tab)</span>
                </Button>
                <a
                  href={site.resume.downloadUrl}
                  aria-label="Download CV"
                  title="Download CV"
                  onClick={() => track("Resume", { action: "download", source: "mobile-menu" })}
                  className="glass grid h-11 w-11 shrink-0 place-items-center rounded-full text-muted hover:text-primary-text"
                >
                  <FiDownload aria-hidden="true" />
                </a>
              </m.li>
            </m.ul>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
