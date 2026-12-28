"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CalendarClock,
  ChevronDown,
  Layers,
  RotateCcw,
  ShieldCheck,
  Users,
  Workflow,
} from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { TechIcon } from "@/components/ui/tech-icon";
import { relayProject } from "@/lib/data";

type ModeId = "schedule" | "dag" | "recovery" | "dlq";

const modes: {
  id: ModeId;
  label: string;
  caption: string;
  nodes: string[];
  edges: string[];
  accent: string;
}[] = [
  {
    id: "schedule",
    label: "Scheduled execution",
    caption:
      "Clients submit jobs → the scheduler persists definitions and dispatches due work through Redis → stateless workers execute → state is recorded in PostgreSQL.",
    nodes: ["clients", "scheduler", "queue", "workers", "postgres"],
    edges: ["c-s", "s-q", "q-w", "w-p", "s-p"],
    accent: "#5b96ff",
  },
  {
    id: "dag",
    label: "DAG workflows",
    caption:
      "Multi-step workflows resolve task dependencies before dispatch; each stage is enqueued only after upstream tasks succeed, with tenant isolation throughout.",
    nodes: ["clients", "scheduler", "queue", "workers", "postgres"],
    edges: ["c-s", "s-q", "q-w", "w-p", "s-p"],
    accent: "#a78bfa",
  },
  {
    id: "recovery",
    label: "Crash recovery",
    caption:
      "When a worker dies mid-execution, lease expiry returns the task to the queue. At-least-once delivery plus idempotency keys keep retries safe.",
    nodes: ["scheduler", "queue", "workers", "postgres"],
    edges: ["s-q", "q-w", "w-p"],
    accent: "#a78bfa",
  },
  {
    id: "dlq",
    label: "Retry & DLQ replay",
    caption:
      "Exhausted retries land in a dead-letter queue for inspection; once the underlying issue is resolved, failed jobs can be replayed through the pipeline.",
    nodes: ["queue", "workers", "dlq", "scheduler"],
    edges: ["w-d", "d-q", "q-w"],
    accent: "#5b96ff",
  },
];

const nodes = [
  { id: "clients", x: 24, y: 132, w: 158, h: 76, title: "Clients & API", subtitle: "tenant requests" },
  { id: "scheduler", x: 248, y: 38, w: 206, h: 82, title: "Scheduler", subtitle: "cron · DAG engine" },
  { id: "queue", x: 248, y: 224, w: 206, h: 82, title: "Redis Queue", subtitle: "durable dispatch" },
  { id: "workers", x: 518, y: 130, w: 196, h: 88, title: "Worker Pool", subtitle: "horizontal scaling × N" },
  { id: "postgres", x: 784, y: 38, w: 190, h: 82, title: "PostgreSQL", subtitle: "jobs · state · tenants" },
  { id: "dlq", x: 784, y: 224, w: 190, h: 82, title: "Dead-Letter Queue", subtitle: "inspect · replay" },
] as const;

const edges = [
  { id: "c-s", d: "M182 156 C215 156 215 79 248 79" },
  { id: "s-q", d: "M351 120 L351 224" },
  { id: "q-w", d: "M454 265 C486 265 486 174 518 174" },
  { id: "s-p", d: "M454 79 L784 79" },
  { id: "w-p", d: "M714 156 C748 156 750 79 784 79" },
  { id: "w-d", d: "M714 196 C748 196 750 265 784 265" },
  { id: "d-q", d: "M784 282 C650 336 430 336 351 306" },
] as const;

const highlightIcons = [Users, CalendarClock, ShieldCheck, Layers, RotateCcw, Activity];

const stackIconMap: Record<string, string> = {
  TypeScript: "typescript",
  "Node.js": "nodejs",
  React: "react",
  PostgreSQL: "postgresql",
  Redis: "redis",
  Docker: "docker",
  Prometheus: "prometheus",
  Grafana: "grafana",
  "GitHub Actions": "githubactions",
  k6: "k6",
};

export function RelayShowcase() {
  const [mode, setMode] = useState<ModeId>("schedule");
  const [openDetail, setOpenDetail] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const activeMode = modes.find((m) => m.id === mode) ?? modes[0];

  return (
    <Reveal>
      <article
        className="relative overflow-hidden rounded-[32px] border border-[#263552] bg-[#080e1d] text-[#eaf1ff] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.85)]"
        aria-labelledby="relay-title"
      >
        <div
          className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.2), transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.05) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} aria-hidden="true" />

        <div className="relative p-6 sm:p-9 lg:p-11">
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#5b96ff]/30 bg-[#5b96ff]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8ab8ff]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5b96ff]" aria-hidden="true" />
                  {relayProject.badge}
                </span>
                <span className="font-mono text-[11px] text-[#7387a8]">Case Study / 01</span>
              </div>
              <h3
                id="relay-title"
                className="mt-5 font-display text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-[2.75rem]"
              >
                {relayProject.name}
                <span className="ml-3 text-lg font-normal tracking-normal text-[#8ab8ff] sm:text-xl">
                  — {relayProject.subtitle}
                </span>
              </h3>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#a7b7d0]">{relayProject.summary}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5b96ff] px-4 py-2.5 text-[13px] font-semibold text-[#07101f] transition-colors hover:bg-[#7babff]"
              >
                Discuss this project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              {relayProject.repoUrl ? (
                <a
                  href={relayProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#2b3c5c] px-4 py-2.5 text-[13px] font-medium text-[#cfdcf0] transition-colors hover:border-[#5b96ff]/60 hover:text-white"
                >
                  View Repository <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="font-mono text-[11px] text-[#7387a8]">Source shared on request</span>
              )}
            </div>
          </div>

          {/* Architecture diagram */}
          <div className="mt-9 overflow-hidden rounded-2xl border border-[#22314d] bg-[#0b1325]/90">
            <div className="flex flex-col justify-between gap-3 border-b border-[#22314d] px-5 py-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <Workflow className="h-4 w-4 text-[#8ab8ff]" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#b6c6e0]">
                  System Architecture
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Architecture flow mode">
                {modes.map((item) => {
                  const isActive = item.id === mode;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setMode(item.id)}
                      className={`rounded-lg px-2.5 py-1.5 font-mono text-[10.5px] transition-colors ${
                        isActive
                          ? "bg-[#5b96ff]/15 text-[#9dc2ff] ring-1 ring-[#5b96ff]/40"
                          : "text-[#7d91b0] hover:bg-white/5 hover:text-[#cfdcf0]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="overflow-x-auto px-3 py-4 sm:px-5 sm:py-6">
              <svg
                viewBox="0 0 1000 350"
                className="h-auto min-w-[680px] w-full"
                role="img"
                aria-label={`Relay architecture diagram: ${activeMode.label}. ${activeMode.caption}`}
              >
                <defs>
                  <marker id="relay-arrow-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" fill={activeMode.accent} />
                  </marker>
                  <marker id="relay-arrow-idle" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M0 0 L10 5 L0 10 z" fill="#2b3c5c" />
                  </marker>
                </defs>

                {edges.map((edge) => {
                  const isActive = activeMode.edges.includes(edge.id);
                  return (
                    <path
                      key={edge.id}
                      d={edge.d}
                      fill="none"
                      stroke={isActive ? activeMode.accent : "#273650"}
                      strokeWidth={isActive ? 2 : 1.2}
                      strokeDasharray={isActive ? "7 7" : undefined}
                      strokeLinecap="round"
                      markerEnd={`url(#relay-arrow-${isActive ? "active" : "idle"})`}
                      className={isActive && !reduceMotion ? "animate-flow-dash" : undefined}
                      opacity={isActive ? 1 : 0.7}
                      style={{ transition: "stroke 300ms ease, opacity 300ms ease" }}
                    />
                  );
                })}

                {nodes.map((node) => {
                  const isActive = activeMode.nodes.includes(node.id);
                  return (
                    <g key={node.id} style={{ transition: "opacity 300ms ease" }} opacity={isActive ? 1 : 0.5}>
                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx={14}
                        fill={isActive ? "#12203a" : "#0e182c"}
                        stroke={isActive ? activeMode.accent : "#263754"}
                        strokeWidth={isActive ? 1.6 : 1}
                      />
                      <circle cx={node.x + 18} cy={node.y + 19} r={3.5} fill={isActive ? activeMode.accent : "#3c4f70"} />
                      <text
                        x={node.x + 30}
                        y={node.y + 23}
                        fill="#eaf1ff"
                        fontSize="13"
                        fontWeight="600"
                        fontFamily="var(--font-display), sans-serif"
                      >
                        {node.title}
                      </text>
                      <text
                        x={node.x + 18}
                        y={node.y + 52}
                        fill="#8498b8"
                        fontSize="10.5"
                        fontFamily="var(--font-mono), monospace"
                      >
                        {node.subtitle}
                      </text>
                    </g>
                  );
                })}

                <text x="24" y="330" fill="#5f7496" fontSize="10" fontFamily="var(--font-mono), monospace">
                  OBSERVABILITY: PROMETHEUS METRICS · GRAFANA DASHBOARDS · K6 LOAD TESTS
                </text>
              </svg>
            </div>

            <div className="border-t border-[#22314d] bg-[#091122] px-5 py-3.5">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeMode.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#9db0ce]"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: activeMode.accent }}
                    aria-hidden="true"
                  />
                  {activeMode.caption}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Highlights */}
          <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {relayProject.highlights.map((item, index) => {
              const Icon = highlightIcons[index];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#22314d] bg-[#0d1629]/80 p-5 transition-colors hover:border-[#5b96ff]/40"
                >
                  <Icon className="h-[18px] w-[18px] text-[#8ab8ff]" aria-hidden="true" />
                  <h4 className="mt-3.5 font-display text-[15px] font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#94a7c4]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Tech stack */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#22314d] pt-6">
            <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7387a8]">
              Stack
            </span>
            {relayProject.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#263754] bg-[#101b31] px-2.5 py-1.5 font-mono text-[11px] text-[#bfd0ea]"
              >
                <TechIcon name={stackIconMap[tech] ?? "terminal"} className="h-3.5 w-3.5 text-[#8ab8ff]" />
                {tech}
              </span>
            ))}
          </div>

          {/* Expandable architecture notes */}
          <div className="mt-8 rounded-2xl border border-[#22314d] bg-[#0b1325]/70">
            <button
              type="button"
              onClick={() => setOpenDetail(openDetail === null ? 0 : null)}
              aria-expanded={openDetail !== null}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display text-[15px] font-semibold text-white">
                Architecture deep dive
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[#8ab8ff] transition-transform ${openDetail !== null ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {openDetail !== null ? (
                <motion.div
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-4 border-t border-[#22314d] p-5 sm:grid-cols-3">
                    {relayProject.deepDive.map((detail, index) => (
                      <div key={detail.label}>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8ab8ff]">
                          0{index + 1} / {detail.label}
                        </p>
                        <p className="mt-2 text-[13px] leading-relaxed text-[#9db0ce]">
                          {detail.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
