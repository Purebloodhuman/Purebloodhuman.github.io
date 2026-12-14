import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[var(--color-border-subtle)] bg-[var(--color-background)]"
    >
      <div className="mx-auto max-w-[1160px] lg:border-x lg:border-[var(--color-border-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Bio & Engineering Principles */}
          <div className="px-6 py-16 sm:py-20 lg:col-span-6 lg:border-r lg:border-[var(--color-border-subtle)] lg:px-10 lg:py-24">
            <Reveal>
              <div className="flex items-center gap-3">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
                  About Me
                </h2>
                <span className="font-mono text-sm font-medium text-[var(--color-accent)]">
                  [03]
                </span>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base">
                {profile.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 divide-y divide-[var(--color-border-subtle)] border-y border-[var(--color-border-subtle)]">
                {profile.principles.map((item) => (
                  <div key={item.label} className="grid grid-cols-12 gap-3 py-4">
                    <span className="col-span-2 font-mono text-xs font-medium text-[var(--color-accent)]">
                      {item.label}
                    </span>
                    <div className="col-span-10">
                      <h3 className="font-heading text-sm font-semibold text-[var(--color-foreground)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Technical Skills Matrix */}
          <div className="border-t border-[var(--color-border-subtle)] px-6 py-16 sm:py-20 lg:col-span-6 lg:border-t-0 lg:px-10 lg:py-24">
            <Reveal delayMs={80}>
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
                  Technical Stack
                </h2>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted-foreground)]">
                  Core Toolkit
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {profile.skillGroups.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-5"
                  >
                    <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                      {group.category}
                    </h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <li
                          key={skill}
                          className="whitespace-nowrap rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-background)] px-2.5 py-1 text-xs font-medium text-[var(--color-foreground)]"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
