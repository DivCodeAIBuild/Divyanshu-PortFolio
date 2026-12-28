import { ArrowUpRight } from "lucide-react";
import { ExpenseProject } from "@/components/projects/expense-project";
import { RelayShowcase } from "@/components/projects/relay-showcase";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon } from "@/components/ui/social-icons";
import { profile } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28" aria-labelledby="projects-heading">
      <div className="section-shell">
        <Reveal>
          <div id="projects-heading">
            <SectionHeading
              index="03"
              eyebrow="Featured Projects"
              title={
                <>
                  Systems built to
                  <br />
                  <span className="gradient-text">hold up in production.</span>
                </>
              }
              description="Selected work focused on distributed orchestration, API design, reliability, and observability."
            />
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          <RelayShowcase />
          <ExpenseProject />
        </div>

        <Reveal delay={0.1}>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="card mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <GitHubIcon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[15px] font-semibold text-ink">Explore more on GitHub</p>
                <p className="font-mono text-[11px] text-subtle">github.com/DivCodeAIBuild</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-accent">
              Visit profile <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
