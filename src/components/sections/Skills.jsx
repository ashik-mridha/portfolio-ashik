"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/animations/Marquee";
import { allSkills, skillCategories } from "@/data/skills";
import { useMotionPrefs } from "@/hooks/useMotionPrefs";

export function Skills() {
  const [category, setCategory] = useState("All");
  const { reduce } = useMotionPrefs();
  const visible = category === "All" ? allSkills : allSkills.filter((s) => s.category === category);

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
              onClick={() => setCategory(c)}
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

        <div role="tabpanel" aria-label={`${category} skills`}>
        <LayoutGroup>
          <m.ul layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map(({ title, icon: Icon, color, category: cat }) => (
                <m.li
                  key={title}
                  layout={!reduce}
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 0.9 }}
                  transition={{ duration: 0.25 }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  className="glass flex flex-col items-center gap-3 rounded-xl px-4 py-6 text-center"
                >
                  <Icon aria-hidden="true" size={36} style={{ color }} />
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-xs text-subtle">{cat}</span>
                </m.li>
              ))}
            </AnimatePresence>
          </m.ul>
        </LayoutGroup>
        </div>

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
