import { ArrowUpRight, Briefcase, GraduationCap, Trophy, Waypoints } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { education } from "@/lib/data";

const interests = [
  "Distributed Systems",
  "Backend Architecture",
  "Developer Tools",
  "AI-Powered Automation",
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28" aria-labelledby="about-heading">
      <div className="section-shell">
        <Reveal>
          <div id="about-heading">
            <SectionHeading
              index="01"
              eyebrow="About Me"
              title={
                <>
                  Engineering mind,
                  <br />
                  <span className="gradient-text">systems thinking.</span>
                </>
              }
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <article className="card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <span className="mono-label">profile / overview</span>
                  <span className="font-mono text-[11px] text-subtle">B.Tech CSE &apos;26</span>
                </div>
                <p className="mt-7 text-[16px] leading-[1.8] text-ink/90 sm:text-[17px]">
                  I&apos;m a B.Tech Computer Science and Engineering graduate from JECRC University
                  with hands-on experience in software development, backend engineering, automated
                  testing, and cloud technologies.
                </p>
                <p className="mt-5 text-[15px] leading-[1.8] text-muted">
                  Currently working as a <span className="font-medium text-ink">Validation Specialist at Indus Towers Limited</span>,
                  with previous experience as a <span className="font-medium text-ink">DevOps Engineer Intern at KVON Tech Consultancy Services</span>.
                </p>
                <p className="mt-5 text-[15px] leading-[1.8] text-muted">
                  I&apos;m particularly interested in distributed systems, backend architecture,
                  developer tools, and AI-powered automation.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
                {interests.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-line bg-bg-alt/70 px-3 py-1.5 font-mono text-[11px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>

          <div className="flex flex-col gap-5 lg:col-span-5">
            <Reveal delay={0.12} className="flex-1">
              <div className="card group flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mono-label">Current</span>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-semibold text-ink">Validation Specialist</h3>
                  <p className="mt-1 text-sm text-muted">Indus Towers Limited</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] text-subtle">
                  <span>June 2026 – Present</span>
                  <span>Gurugram</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="flex-1">
              <div className="card group flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-violet-accent">
                    <Waypoints className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="mono-label">Previous</span>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-semibold text-ink">DevOps Engineer Intern</h3>
                  <p className="mt-1 text-sm text-muted">KVON Tech Consultancy Services</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] text-subtle">
                  <span>Jan – May 2026</span>
                  <span>Jaipur</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <Reveal delay={0.08}>
            <div className="card h-full rounded-3xl p-6">
              <GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" />
              <p className="mt-5 font-display text-base font-semibold text-ink">{education.institution}</p>
              <p className="mt-1 text-sm text-muted">B.Tech in Computer Science &amp; Engineering</p>
              <p className="mt-4 font-mono text-[11px] text-subtle">{education.period} · CGPA {education.cgpa}</p>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="card h-full rounded-3xl p-6">
              <Waypoints className="h-5 w-5 text-violet-accent" aria-hidden="true" />
              <p className="mt-5 font-display text-base font-semibold text-ink">How I work</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Reliability first, clean interfaces, and automation over repetition.
              </p>
              <a
                href="#projects"
                className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
              >
                See the systems <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="card h-full rounded-3xl p-6">
              <Trophy className="h-5 w-5 text-accent" aria-hidden="true" />
              <p className="mt-5 font-display text-base font-semibold text-ink">Beyond the terminal</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                Selected for the district-level badminton competition during university.
              </p>
              <p className="mt-4 font-mono text-[11px] text-subtle">Discipline · Focus · Consistency</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
