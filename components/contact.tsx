"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { socialLinks } from "@/components/ui/social-icons";
import { profile } from "@/lib/data";

const opportunityAreas = [
  "Software Engineering",
  "Backend Development",
  "Cloud Engineering",
  "DevOps",
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formNote, setFormNote] = useState("");
  const reduceMotion = useReducedMotion();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for browsers without clipboard permissions.
      const input = document.createElement("textarea");
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setFormNote("Please add your name and a short message before continuing.");
      return;
    }
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${form.name.trim()} — Software Engineering opportunity`
    );
    const body = encodeURIComponent(
      `Hi Divyanshu,\n\n${form.message.trim()}\n\n— ${form.name.trim()}${
        form.email.trim() ? `\nReply to: ${form.email.trim()}` : ""
      }`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormNote(
      "Your email app should open with the message prefilled. If it didn't, copy the email address and send it directly."
    );
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line py-24 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.13), transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-10 h-[380px] w-[380px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.11), transparent 70%)" }}
        aria-hidden="true"
      />

      <div className="section-shell relative z-10">
        <Reveal>
          <div id="contact-heading">
            <SectionHeading
              index="06"
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s build something
                  <br />
                  <span className="gradient-text">meaningful together.</span>
                </>
              }
            />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-6" delay={0.05}>
            <div className="flex h-full flex-col justify-between gap-8 rounded-3xl border border-line bg-surface p-7 backdrop-blur-lg sm:p-9">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-alt/70 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-muted">
                    Open to opportunities · 2026
                  </span>
                </div>
                <p className="mt-6 text-[15.5px] leading-[1.8] text-muted">
                  Open to opportunities in{" "}
                  {opportunityAreas.map((area, index) => (
                    <span key={area}>
                      <span className="font-medium text-ink">{area}</span>
                      {index < opportunityAreas.length - 1 ? ", " : "."}
                    </span>
                  ))}
                </p>

                <div className="mt-8 rounded-2xl border border-line bg-bg-alt/60 p-4 sm:p-5">
                  <span className="mono-label">Direct email</span>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-display text-[15px] font-semibold text-ink transition-colors hover:text-accent sm:text-base"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? "Email address copied" : "Copy email address"}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={profile.resumePath}
                  download={profile.resumeFilename}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-[11.5px] text-accent transition-opacity hover:opacity-80"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download resume (PDF)
                </a>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {socialLinks.map(({ name, href, handle, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-line bg-bg-alt/50 p-4 transition-colors hover:border-accent/45"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="h-[18px] w-[18px] text-muted transition-colors group-hover:text-accent" />
                      <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden="true" />
                    </div>
                    <div className="mt-4">
                      <p className="font-display text-[13.5px] font-semibold text-ink">{name}</p>
                      <p className="mt-0.5 truncate font-mono text-[10px] text-subtle">{handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.12}>
            <form
              onSubmit={handleSubmit}
              className="flex h-full flex-col rounded-3xl border border-line bg-surface p-7 backdrop-blur-lg sm:p-9"
              aria-label="Send an email message"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">Send a message</h3>
                  <p className="font-mono text-[10.5px] text-subtle">
                    Opens your email app with the details prefilled
                  </p>
                </div>
              </div>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    Your name <span className="text-accent">*</span>
                  </span>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    placeholder="Ada Lovelace"
                    className="w-full rounded-xl border border-line bg-bg-alt/60 px-4 py-3 text-[14px] text-ink placeholder:text-subtle/70 transition-colors focus:border-accent focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    Email address
                  </span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    placeholder="ada@company.com"
                    className="w-full rounded-xl border border-line bg-bg-alt/60 px-4 py-3 text-[14px] text-ink placeholder:text-subtle/70 transition-colors focus:border-accent focus:outline-none"
                  />
                </label>
              </div>

              <label className="mt-4 flex flex-1 flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  Message <span className="text-accent">*</span>
                </span>
                <textarea
                  required
                  rows={6}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="Tell me about the role, team, or project you have in mind..."
                  className="w-full flex-1 resize-none rounded-xl border border-line bg-bg-alt/60 px-4 py-3 text-[14px] leading-relaxed text-ink placeholder:text-subtle/70 transition-colors focus:border-accent focus:outline-none"
                />
              </label>

              {formNote ? (
                <motion.p
                  initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="mt-4 text-[12.5px] leading-relaxed text-accent"
                >
                  {formNote}
                </motion.p>
              ) : null}

              <button
                type="submit"
                className="group mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-accent-btn px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-btn-hover"
              >
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                Compose Email
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
