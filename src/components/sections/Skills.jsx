"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/animations/Marquee";
import { allSkills, skillCategories } from "@/data/skills";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

function useRowLimit() {
  const [limit, setLimit] = useState(6);

  useEffect(() => {
    const calc = () => {
      if (window.innerWidth >= 1024) setLimit(12); // 4 cols x 3 rows
      else if (window.innerWidth >= 640) setLimit(9); // 3 cols x 3 rows
      else setLimit(6); // 2 cols x 3 rows
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  return limit;
}

export function Skills() {
  const [category, setCategory] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const { reduce } = useMotionPrefs();
  const limit = useRowLimit();

  const filtered = category === "All" ? allSkills : allSkills.filter((s) => s.category === category);
  const canExpand = filtered.length > limit;
  const visible = showAll || !canExpand ? filtered : filtered.slice(0, limit);

  const handleCategory = (next) => {
    setCategory(next);
    setShowAll(false);
  };

  return (
    <Section id="skills" aria-labelledby="skills-title">
      <Container>
        <SectionHeading
          id="skills-title"
          eyebrow="Technical skills"
          title="My tech"
          highlight="stack"
          subtitle="Technologies and tools I use to build modern, responsive, and scalable web applications — including AI-assisted workflows, used in-depth with every line reviewed for the desired project goal."
        />

        <div role="tablist" aria-label="Skill categories" className="mb-10 flex flex-wrap justify-center gap-2">
          {skillCategories.map((c) => (
            <button
              key={c}
              role="tab"
              type="button"
              aria-selected={category === c}
              onClick={() => handleCategory(c)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                category === c ? "text-white" : "text-muted hover:text-fg"
              }`}
            >
              {category === c && (
                <m.span
                  layoutId="skill-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-primary to-primary-2"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {c}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-label={`${category} skills`} className="relative">
          <LayoutGroup>
            <m.ul layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map(({ title, icon: Icon, color, category: cat }, index) => (
                  <m.li
                    key={title}
                    layout={!reduce}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.92, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.92, filter: "blur(4px)" }}
                    transition={{
                      duration: 0.38,
                      delay: reduce ? 0 : Math.min(index * 0.035, 0.32),
                      layout: { type: "spring", stiffness: 320, damping: 30 },
                    }}
                    whileHover={
                      reduce
                        ? undefined
                        : {
                            y: -8,
                            scale: 1.035,
                            transition: { type: "spring", stiffness: 380, damping: 22 },
                          }
                    }
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="group relative"
                  >
                    <div className="glass relative flex h-full flex-col items-center gap-3 overflow-hidden rounded-xl px-4 py-6 text-center transition-shadow duration-300 group-hover:shadow-[0_0_0_1px_rgba(124,92,255,0.25),0_18px_50px_-18px_rgba(124,92,255,0.45)]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 right-0 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                        style={{ backgroundColor: color === "currentColor" ? "#7c5cff" : color }}
                      />
                      <m.span
                        aria-hidden="true"
                        className="grid h-14 w-14 place-items-center rounded-2xl bg-white/5 ring-1 ring-white/10"
                        whileHover={reduce ? undefined : { rotate: [0, -8, 8, 0], scale: 1.12 }}
                        transition={{ duration: 0.45 }}
                      >
                        <Icon size={30} style={{ color }} />
                      </m.span>
                      <span className="text-sm font-semibold leading-snug">{title}</span>
                      <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-subtle ring-1 ring-white/5">
                        {cat}
                      </span>
                    </div>
                  </m.li>
                ))}
              </AnimatePresence>
            </m.ul>
          </LayoutGroup>

          {!showAll && canExpand && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-bg via-bg/80 to-transparent"
            />
          )}
        </div>

        {canExpand && (
          <div className="mt-8 flex justify-center">
            <m.button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-fg transition-colors hover:text-primary-text"
              aria-expanded={showAll}
              aria-controls="skills-title"
            >
              {showAll ? "Show less" : `See all skills (${filtered.length})`}
              <m.span
                aria-hidden="true"
                animate={{ y: showAll ? 0 : [0, 3, 0] }}
                transition={{ duration: 1.4, repeat: showAll || reduce ? 0 : Infinity, ease: "easeInOut" }}
              >
                {showAll ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
              </m.span>
            </m.button>
          </div>
        )}

        <div className="mt-14">
          <Marquee>
            {allSkills.map(({ title, icon: Icon, color }) => (
              <span key={title} className="glass flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-medium text-muted">
                <Icon aria-hidden="true" size={18} style={{ color }} />
                {title}
              </span>
            ))}
          </Marquee>
        </div>
      </Container>
    </Section>
  );
}
