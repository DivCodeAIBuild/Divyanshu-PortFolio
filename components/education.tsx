import { Award, GraduationCap, Trophy } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { education } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28" aria-labelledby="education-heading">
      <div className="section-shell">
        <Reveal>
          <div id="education-heading">
            <SectionHeading
              index="05"
              eyebrow="Education"
              title={
                <>
                  Strong foundations,
                  <br />
                  <span className="gradient-text">applied every day.</span>
                </>
              }
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-8" delay={0.05}>
            <article className="card relative h-full overflow-hidden rounded-3xl p-7 sm:p-9">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/8 blur-3xl"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="rounded-lg border border-line bg-bg-alt/70 px-3 py-1.5 font-mono text-[11px] text-muted">
                  {education.period}
                </span>
              </div>

              <div className="mt-7">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
                  {education.institution}
                </h3>
                <p className="mt-2 text-[15.5px] text-muted">{education.degree}</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <div className="flex items-center gap-2 rounded-xl border border-line bg-bg-alt/60 px-4 py-2.5">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-subtle">CGPA</span>
                  <span className="font-display text-base font-semibold text-ink">
                    {education.cgpa}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-subtle">
                  B.Tech · Computer Science &amp; Engineering
                </span>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-4" delay={0.12}>
            <div className="card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-violet-accent">
                <Trophy className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="mt-8">
                <p className="mono-label">Co-curricular</p>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                  {education.achievement}
                </p>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                  A nod to the consistency and competitive spirit carried into engineering work.
                </p>
              </div>
              <div className="mt-8 border-t border-line pt-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle">
                JECRC University · Jaipur
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
