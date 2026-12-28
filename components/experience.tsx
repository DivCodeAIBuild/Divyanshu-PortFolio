"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experiences } from "@/lib/data";

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 60%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-24 sm:py-28" aria-labelledby="experience-heading">
      <div className="section-shell">
        <Reveal>
          <div id="experience-heading">
            <SectionHeading
              index="04"
              eyebrow="Professional Experience"
              title={
                <>
                  Real systems,
                  <br />
                  <span className="gradient-text">real responsibility.</span>
                </>
              }
            />
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4" delay={0.05}>
            <div className="lg:sticky lg:top-28">
              <div className="card rounded-3xl p-6 sm:p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                  From infrastructure to operations
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-muted">
                  Hands-on work across cloud delivery, containerization, automation, and
                  operational reliability in production environments.
                </p>
                <div className="mt-6 flex items-center gap-2 border-t border-line pt-5 font-mono text-[11px] text-subtle">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Currently at Indus Towers Limited
                </div>
              </div>
            </div>
          </Reveal>

          <div ref={containerRef} className="relative lg:col-span-8">
            <div className="absolute bottom-4 left-[11px] top-4 w-px bg-line-strong" aria-hidden="true" />
            <motion.div
              style={reduceMotion ? { scaleY: 1 } : { scaleY: lineScale }}
              className="absolute bottom-4 left-[11px] top-4 w-px origin-top bg-gradient-to-b from-accent via-accent to-violet-accent"
              aria-hidden="true"
            />

            <div className="space-y-8">
              {experiences.map((item, index) => (
                <Reveal key={item.company} delay={index * 0.1}>
                  <article className="relative pl-10">
                    <span
                      className={`absolute left-0 top-6 flex h-[23px] w-[23px] items-center justify-center rounded-full border-2 border-bg ${
                        index === 0 ? "bg-accent" : "bg-surface-solid ring-1 ring-line-strong"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${index === 0 ? "bg-white" : "bg-subtle"}`}
                      />
                    </span>

                    <div className="card rounded-3xl p-6 sm:p-8">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl">
                              {item.role}
                            </h3>
                            {index === 0 ? (
                              <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                                Current
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 text-[15px] font-medium text-accent">{item.company}</p>
                        </div>
                        <span className="rounded-lg border border-line bg-bg-alt/70 px-2.5 py-1 font-mono text-[10.5px] text-muted">
                          {item.type}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-subtle">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>

                      <p className="mt-5 text-[14px] leading-relaxed text-muted">{item.summary}</p>

                      <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-muted">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-line bg-bg-alt/60 px-2.5 py-1 font-mono text-[10.5px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
