"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, FileJson, Server, Terminal } from "lucide-react";
import { useState } from "react";
import { GitHubIcon } from "@/components/ui/social-icons";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icon";
import { expenseProject } from "@/lib/data";

const stackIconMap: Record<string, string> = {
  Python: "python",
  FastAPI: "fastapi",
  Pydantic: "api",
  Pytest: "pytest",
  "REST APIs": "api",
};

const flowNodes = [
  { label: "REST Client", detail: "HTTP requests", icon: Terminal },
  { label: "FastAPI", detail: "routing & endpoints", icon: Server },
  { label: "Pydantic", detail: "schema validation", icon: FileJson },
];

export function ExpenseProject() {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <Reveal delay={0.08}>
      <article className="card grid overflow-hidden rounded-3xl lg:grid-cols-[1.15fr_0.85fr]" aria-labelledby="expense-title">
        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="mono-label">Project / 02</span>
              <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
              <span className="font-mono text-[10.5px] text-accent">Backend API</span>
            </div>
            <h3 id="expense-title" className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-[1.75rem]">
              {expenseProject.name}
            </h3>
            <p className="mt-1 font-mono text-[11.5px] text-subtle">{expenseProject.subtitle}</p>
            <p className="mt-5 text-[14.5px] leading-[1.75] text-muted">{expenseProject.summary}</p>

            <ul className="mt-6 space-y-2.5">
              {expenseProject.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-[13.5px] text-muted">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {expenseProject.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-bg-alt/70 px-2.5 py-1.5 font-mono text-[11px] text-muted"
              >
                <TechIcon name={stackIconMap[tech] ?? "api"} className="h-3.5 w-3.5 text-accent" />
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <a
              href={expenseProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent-btn px-4 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-accent-btn-hover"
            >
              <GitHubIcon className="h-4 w-4" />
              Verified GitHub Repo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 rounded-xl border border-line px-4 py-2.5 text-[13px] font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
            >
              Architecture notes
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-5 grid gap-4 rounded-2xl border border-line bg-bg-alt/50 p-5 sm:grid-cols-2">
                  {expenseProject.deepDive.map((item) => (
                    <div key={item.label}>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                        {item.label}
                      </p>
                      <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{item.text}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Right — request flow visualization */}
        <div className="relative flex flex-col justify-center gap-4 border-t border-line bg-bg-alt/40 p-7 sm:p-9 lg:border-l lg:border-t-0">
          <span className="mono-label">Request pipeline</span>
          <div className="flex flex-col gap-3">
            {flowNodes.map((node, index) => {
              const Icon = node.icon;
              return (
                <div key={node.label}>
                  <div className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-[13.5px] font-semibold text-ink">{node.label}</p>
                      <p className="font-mono text-[10px] text-subtle">{node.detail}</p>
                    </div>
                    <span className="ml-auto font-mono text-[10px] text-subtle">0{index + 1}</span>
                  </div>
                  {index < flowNodes.length - 1 ? (
                    <div className="ml-[34px] h-4 w-px bg-gradient-to-b from-accent/60 to-transparent" aria-hidden="true" />
                  ) : null}
                </div>
              );
            })}
            <div className="mt-1 flex flex-wrap gap-2 rounded-2xl border border-dashed border-line-strong px-4 py-3 font-mono text-[10.5px] text-subtle">
              <span>Swagger UI</span>
              <span>·</span>
              <span>Pytest suite</span>
              <span>·</span>
              <span>Spend summaries</span>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
