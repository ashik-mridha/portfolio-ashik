"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, m } from "framer-motion";
import {
  FiCopy,
  FiDownload,
  FiFileText,
  FiExternalLink,
  FiFolder,
  FiGithub,
  FiHome,
  FiLinkedin,
  FiMail,
  FiMessageCircle,
  FiMoon,
  FiSearch,
  FiFacebook,
  FiSun,
  FiMonitor,
  FiHash,
} from "react-icons/fi";
import { navItems, site } from "@/lib/site";
import { copyText } from "@/lib/clipboard";
import { OPEN_PALETTE_EVENT } from "@/lib/events";
import { track } from "@/lib/analytics";

export function CommandPalette() {
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setCursor(0);
  }, []);

  const goSection = useCallback(
    (id) => {
      if (pathname === "/") {
        if (id === "home") window.scrollTo({ top: 0, behavior: "smooth" });
        else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(id === "home" ? "/" : `/#${id}`);
      }
    },
    [pathname, router],
  );

  const actions = useMemo(() => {
    const list = [
      ...navItems.map((n) => ({
        id: `go-${n.id}`,
        group: "Navigate",
        label: `Go to ${n.label}`,
        icon: n.id === "home" ? FiHome : FiHash,
        run: () => goSection(n.id),
      })),
      { id: "go-projects-page", group: "Navigate", label: "Browse all projects", icon: FiFolder, run: () => router.push("/projects") },
      {
        id: "theme",
        group: "Preferences",
        label: resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        icon: resolvedTheme === "dark" ? FiSun : FiMoon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      { id: "theme-system", group: "Preferences", label: "Use system theme", icon: FiMonitor, run: () => setTheme("system") },
      {
        id: "resume-view",
        group: "Contact",
        label: "View resume",
        icon: FiFileText,
        run: () => {
          track("Resume", { action: "view", source: "palette" });
          window.open(site.resume.viewUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "resume-download",
        group: "Contact",
        label: "Download resume",
        icon: FiDownload,
        run: () => {
          track("Resume", { action: "download", source: "palette" });
          window.location.assign(site.resume.downloadUrl);
        },
      },
      { id: "copy-email", group: "Contact", label: "Copy email address", icon: FiCopy, run: () => copyText(site.email, "Email copied") },
      { id: "copy-phone", group: "Contact", label: "Copy phone number", icon: FiCopy, run: () => copyText(site.phone.display, "Phone copied") },
      { id: "email", group: "Contact", label: "Send an email", icon: FiMail, run: () => window.location.assign(`mailto:${site.email}`) },
      { id: "whatsapp", group: "Social", label: "Open WhatsApp", icon: FiMessageCircle, run: () => window.open(site.whatsapp.href, "_blank", "noopener") },
      { id: "github", group: "Social", label: "Open GitHub", icon: FiGithub, run: () => window.open(site.social.github, "_blank", "noopener") },
      { id: "linkedin", group: "Social", label: "Open LinkedIn", icon: FiLinkedin, run: () => window.open(site.social.linkedin, "_blank", "noopener") },
      { id: "facebook", group: "Social", label: "Open Facebook", icon: FiFacebook, run: () => window.open(site.social.facebook, "_blank", "noopener") },
    ];
    return list;
  }, [goSection, resolvedTheme, router, setTheme]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? actions.filter((a) => `${a.label} ${a.group}`.toLowerCase().includes(q)) : actions;
  }, [actions, query]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Escape must work even if focus has not landed in the input yet.
    const onEsc = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onEsc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onEsc);
    };
  }, [open, close]);

  useEffect(() => {
    listRef.current?.querySelector("[aria-selected='true']")?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  const run = (action) => {
    close();
    // let the dialog unmount before scrolling/navigating
    setTimeout(action.run, 50);
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") return close();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => (c + 1) % Math.max(results.length, 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => (c - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === "Enter" && results[cursor]) {
      e.preventDefault();
      run(results[cursor]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <m.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onKeyDown={onKeyDown}
            className="glass backdrop-blur-xl w-full max-w-xl overflow-hidden rounded-2xl bg-surface-strong"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <FiSearch aria-hidden="true" className="text-subtle" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[cursor] ? `palette-${results[cursor].id}` : undefined}
                aria-label="Search commands"
                placeholder="Type a command or search..."
                className="h-14 flex-1 bg-transparent text-base text-fg outline-none placeholder:text-subtle"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 text-[11px] text-subtle">Esc</kbd>
            </div>
            <ul id="palette-list" ref={listRef} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-8 text-center text-sm text-subtle">No results found.</li>}
              {results.map((a, i) => {
                const Icon = a.icon;
                const showGroup = i === 0 || results[i - 1].group !== a.group;
                return (
                  <li key={a.id} role="presentation">
                    {showGroup && (
                      <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-subtle">{a.group}</p>
                    )}
                    <button
                      type="button"
                      role="option"
                      id={`palette-${a.id}`}
                      aria-selected={i === cursor}
                      onMouseMove={() => setCursor(i)}
                      onClick={() => run(a)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        i === cursor ? "bg-primary/15 text-fg" : "text-muted"
                      }`}
                    >
                      <Icon aria-hidden="true" className="shrink-0" />
                      <span className="flex-1">{a.label}</span>
                      {a.group === "Social" && <FiExternalLink aria-hidden="true" className="text-subtle" size={14} />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center justify-between border-t border-line px-4 py-2 text-[11px] text-subtle">
              <span>↑↓ navigate · Enter select</span>
              <span>Ctrl/⌘ + K</span>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
