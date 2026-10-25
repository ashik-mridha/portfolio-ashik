"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { FiSearch, FiX } from "react-icons/fi";
import { ProjectCard } from "./ProjectCard";
import { Button } from "@/components/ui/Button";
import { getTopTags, projects } from "@/data/projects";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

const SORTS = {
  featured: { label: "Featured", fn: () => 0 },
  az: { label: "Title A-Z", fn: (a, b) => a.title.localeCompare(b.title) },
  za: { label: "Title Z-A", fn: (a, b) => b.title.localeCompare(a.title) },
  tech: { label: "Most technologies", fn: (a, b) => b.tags.length - a.tags.length },
};

/** Tag filter (always) + search and sort (full variant), with layout animations. */
export function ProjectsExplorer({ variant = "home" }) {
  const full = variant === "full";
  const [tag, setTag] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const { reduce } = useMotionPrefs();
  const tags = useMemo(() => ["All", ...getTopTags(8)], []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => tag === "All" || p.tags.includes(tag))
      .filter(
        (p) =>
          !q ||
          `${p.title} ${p.subtitle} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(q),
      )
      .sort(SORTS[sort].fn);
  }, [tag, query, sort]);

  const reset = () => {
    setTag("All");
    setQuery("");
    setSort("featured");
  };

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4">
        {full && (
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="glass relative flex h-12 flex-1 items-center gap-3 rounded-full px-4 focus-within:ring-2 focus-within:ring-ring">
              <FiSearch aria-hidden="true" className="text-subtle" />
              <span className="sr-only">Search projects</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, tech or description..."
                className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-subtle"
              />
              {query && (
                <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="text-subtle hover:text-fg">
                  <FiX />
                </button>
              )}
            </label>
            <label className="glass flex h-12 items-center gap-2 rounded-full px-4 text-sm">
              <span className="text-subtle">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="cursor-pointer bg-transparent font-medium outline-none [&>option]:bg-elev [&>option]:text-fg"
              >
                {Object.entries(SORTS).map(([k, s]) => (
                  <option key={k} value={k}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <div role="group" aria-label="Filter projects by technology" className="flex flex-wrap justify-center gap-2">
          {tags.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tag === t}
              onClick={() => setTag(t)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tag === t ? "text-white" : "glass text-muted hover:text-fg"
              }`}
            >
              {tag === t && (
                <m.span
                  layoutId={`tag-pill-${variant}`}
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-primary-2"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {t}
            </button>
          ))}
        </div>
        <p className="text-center text-sm text-subtle" role="status" aria-live="polite">
          Showing {list.length} of {projects.length} projects
        </p>
      </div>

      {list.length === 0 ? (
        <div className="glass mx-auto max-w-md rounded-2xl p-10 text-center">
          <p className="font-display text-xl font-bold">No projects match</p>
          <p className="mt-2 text-sm text-muted">Try a different keyword or clear the filters.</p>
          <Button variant="secondary" size="sm" onClick={reset} className="mt-5">
            Reset filters
          </Button>
        </div>
      ) : (
        <m.ul layout={!reduce} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <m.li
                key={p.id}
                layout={!reduce}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: reduce ? 1 : 0.95 }}
                transition={{ duration: 0.35, delay: Math.min(i, 5) * 0.04 }}
                className="[perspective:900px]"
              >
                <ProjectCard project={p} priority={full && i === 0} />
              </m.li>
            ))}
          </AnimatePresence>
        </m.ul>
      )}
    </div>
  );
}
