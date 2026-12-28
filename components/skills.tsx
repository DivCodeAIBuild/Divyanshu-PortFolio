"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { TechIcon } from "@/components/ui/tech-icon";
import { skillCategories } from "@/lib/data";

const filters = [{ id: "all", title: "All" }, ...skillCategories.map((c) => ({ id: c.id, title: c.title }))];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState("all");
  const reduceMotion = useReducedMotion();

  const visible =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((category) => category.id === activeFilter);

  return (
    <section id="expertise" className="relative py-24 sm:py-28" aria-labelledby="expertise-heading">
      <div className="section-shell">
        <Reveal>
          <div id="expertise-heading">
            <SectionHeading
              index="02"
              eyebrow="Technical Expertise"
              title={
                <>
                  A practical stack for
                  <br />
                  <span className="gradient-text">reliable systems.</span>
                </>
              }
              description="Tools and fundamentals I work with across backend engineering, infrastructure, automation, and computer science."
            />
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div
            className="mt-10 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter technical expertise by category"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative rounded-xl px-3.5 py-2 font-mono text-[11.5px] transition-colors ${
                    isActive ? "text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="skill-filter-pill"
                      className="absolute inset-0 rounded-xl bg-accent-btn"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  ) : (
                    <span className="absolute inset-0 rounded-xl border border-line bg-surface" />
                  )}
                  <span className="relative z-10">{filter.title}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div
          layout={!reduceMotion}
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((category, index) => {
              const wide = activeFilter === "all" && (category.id === "cloud" || category.id === "ai");
              return (
                <motion.article
                  key={category.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={`card group relative overflow-hidden rounded-3xl p-6 sm:p-7 ${
                    wide ? "lg:col-span-2" : ""
                  }`}
                >
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/5 blur-3xl transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                        {category.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-subtle">{category.caption}</p>
                    </div>
                    <span className="font-mono text-[11px] text-subtle/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-6 border-t border-line pt-5">
                    <ul
                      className={`flex flex-wrap gap-2 ${
                        wide ? "sm:grid sm:grid-cols-2" : ""
                      }`}
                    >
                      {category.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex items-center gap-2.5 rounded-xl border border-line bg-bg-alt/60 px-3 py-2 transition-all duration-200 hover:border-accent/40 hover:bg-accent-soft"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg text-muted transition-colors group-hover:text-accent">
                            <TechIcon name={skill.icon} className="h-[15px] w-[15px]" />
                          </span>
                          <span className="text-[13px] font-medium text-ink/90">{skill.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
