import { ArrowUp } from "lucide-react";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, socialLinks } from "@/components/ui/social-icons";
import { navigation, profile } from "@/lib/data";

const iconMap = [GitHubIcon, LinkedInIcon, LeetCodeIcon];

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-alt/40">
      <div className="section-shell py-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] font-display text-sm font-bold text-white">
              DS
            </span>
            <div>
              <p className="font-display text-[15px] font-semibold text-ink">{profile.name}</p>
              <p className="font-mono text-[10.5px] text-subtle">
                Building Software. Engineering Reliability. Automating the Future.
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13px] text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map((item, index) => {
              const Icon = iconMap[index];
              return (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-line pt-6 font-mono text-[10.5px] text-subtle sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>Designed &amp; built with Next.js · Tailwind CSS · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
