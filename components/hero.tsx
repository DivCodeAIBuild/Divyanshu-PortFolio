"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, socialLinks } from "@/components/ui/social-icons";
import { profile } from "@/lib/data";

const socialIconMap = [GitHubIcon, LinkedInIcon, LeetCodeIcon];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const fadeUp = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-32"
      aria-labelledby="hero-heading"
    >
      {/* Technical background */}
      <div className="pointer-events-none absolute inset-0 grid-pattern mask-fade" aria-hidden="true" />
      <div
        className="animate-aurora pointer-events-none absolute -left-32 top-10 h-[460px] w-[460px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="animate-aurora-delayed pointer-events-none absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.14), transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="section-shell relative z-10 grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 xl:gap-16">
        {/* Left column */}
        <div className="flex flex-col items-start">
          <motion.div {...fadeUp(0)} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-muted">
              {profile.availability}
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.06)} className="font-display text-lg font-medium text-muted sm:text-xl">
            Hi, I&apos;m{" "}
            <span className="font-semibold text-ink">{profile.name}</span>
            <span className="text-accent">.</span>
          </motion.p>

          <motion.h1
            id="hero-heading"
            {...fadeUp(0.12)}
            className="mt-3 font-display text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.045em] text-ink sm:text-[3.5rem] lg:text-[3.75rem] xl:text-[4.2rem]"
          >
            Building Software.{" "}
            <br />
            <span className="gradient-text block text-[0.68em] leading-[1.15] tracking-[-0.03em]">
              Software Development Engineer.
            </span>{" "}
            <br />
            Automating the Future.
          </motion.h1>

          <motion.div
            {...fadeUp(0.18)}
            className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted"
          >
            {profile.roles.map((role, index) => (
              <span key={role} className="flex items-center gap-3">
                {index > 0 ? <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" /> : null}
                {role}
              </span>
            ))}
          </motion.div>

          <motion.p {...fadeUp(0.24)} className="mt-6 max-w-xl text-[15.5px] leading-[1.75] text-muted sm:text-base">
            {profile.intro}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-accent-btn px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_36px_-14px_rgba(59,130,246,0.8)] transition-all hover:bg-accent-btn-hover hover:shadow-[0_18px_40px_-12px_rgba(59,130,246,0.9)]"
            >
              View My Projects
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href={profile.resumePath}
              download={profile.resumeFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink backdrop-blur-md transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted transition-colors hover:text-accent"
            >
              Let&apos;s Connect
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div {...fadeUp(0.36)} className="mt-10 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              {socialLinks.map((item, index) => {
                const Icon = socialIconMap[index];
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    title={item.name}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-muted backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
            <span className="hidden h-5 w-px bg-line-strong sm:block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-subtle">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.location}
            </span>
            <a
              href={`mailto:${profile.email}`}
              className="hidden items-center gap-1.5 font-mono text-[11px] text-subtle transition-colors hover:text-accent md:inline-flex"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.email}
            </a>
          </motion.div>
        </div>

        {/* Right column — portrait showcase */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto flex w-full max-w-[420px] flex-col lg:max-w-none"
        >
          <div className="relative">
          <div className="relative rounded-[28px] bg-gradient-to-br from-accent/45 via-line to-violet-accent/40 p-[1.5px] shadow-[0_40px_90px_-45px_rgba(0,0,0,0.65)]">
            <div className="relative overflow-hidden rounded-[26.5px] bg-bg-alt">
              <div className="relative aspect-[4/4.7] w-full">
                {imageFailed ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0e1830] to-[#18203d]">
                    <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] font-display text-4xl font-bold text-white">
                      DS
                    </span>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                      {profile.name}
                    </span>
                  </div>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.photoPath}
                    alt={`Portrait of ${profile.name}`}
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-top"
                    loading="eager"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#070b14]/90 via-[#070b14]/30 to-transparent" />
                <div className="pointer-events-none absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />

                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-lg border border-white/15 bg-[#070b14]/55 px-2.5 py-1.5 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-200">
                    status: open_to_work
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-300/80">
                    SDE · Backend · DSA
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold tracking-[-0.02em] text-white">
                    {profile.name}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating status card */}
          <div className="glass absolute -right-3 -top-5 hidden max-w-[215px] rounded-2xl px-4 py-3 sm:block xl:-right-7">
            <p className="mono-label !text-[9px]">Currently</p>
            <p className="mt-1 font-display text-[13px] font-semibold text-ink">Validation Specialist</p>
            <p className="font-mono text-[10px] text-muted">Indus Towers Limited</p>
          </div>
          </div>

          {/* Full SDE tech stack directly below the portrait */}
          <div className="glass relative z-20 mt-5 rounded-2xl px-5 py-4">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-2.5">
              <p className="mono-label !text-[9px]">SDE Technical Stack</p>
              <span className="font-mono text-[9px] text-accent">core → build</span>
            </div>
            <div className="mt-3 space-y-2.5">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                  Core &amp; CS Fundamentals
                </p>
                <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-ink">
                  C++ · Python · SQL · DSA · OOP · DBMS · OS · Computer Networks
                </p>
              </div>
              <div className="border-t border-line pt-2.5">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                  Backend &amp; Databases
                </p>
                <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-ink">
                  FastAPI · Node.js · REST APIs · PostgreSQL · MySQL · Redis
                </p>
              </div>
              <div className="border-t border-line pt-2.5">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                  Frontend, Cloud &amp; Tools
                </p>
                <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-muted">
                  React · Git · Docker · Linux · GitHub Actions · Pytest · AWS · CI/CD
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-subtle transition-colors hover:text-accent lg:flex"
        aria-label="Scroll to About section"
      >
        Scroll
        <span className="h-7 w-px bg-gradient-to-b from-line-strong to-transparent" aria-hidden="true" />
      </a>
    </section>
  );
}
