import Link from "next/link";
import {
  ArrowRight,
  DownloadSimple,
  GithubLogo,
  LinkedinLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[var(--color-border-subtle)] bg-[var(--color-background)]"
    >
      <div className="mx-auto max-w-[1160px] lg:border-x lg:border-[var(--color-border-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Hero Column */}
          <div className="flex flex-col justify-between px-6 py-16 sm:py-20 lg:col-span-7 lg:border-r lg:border-[var(--color-border-subtle)] lg:px-10 lg:py-24">
            <div>
              {/* Availability Pill */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--color-muted-foreground)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-accent)]"
                />
                <span>{profile.availability}</span>
              </div>

              {/* Display Name & Role */}
              <h1 className="mt-7 font-heading text-4xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                {profile.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-[var(--color-muted-foreground)] sm:text-xl">
                {profile.role}
              </p>

              {/* Value Proposition */}
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted-foreground)]">
                {profile.heroSummary}
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="#projects"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-on-accent)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
                >
                  <span>View Projects</span>
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </Link>

                <a
                  href={profile.resumePath}
                  download="Min_Khant_Resume.pdf"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm font-semibold text-[var(--color-foreground)] transition-colors duration-200 hover:border-[var(--color-accent)]/60 hover:bg-[var(--color-secondary)]"
                >
                  <DownloadSimple size={16} weight="regular" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Social Strip */}
            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-[var(--color-border-subtle)] pt-6 text-sm">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
              >
                <GithubLogo size={18} weight="regular" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
              >
                <LinkedinLogo size={18} weight="regular" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
              >
                <EnvelopeSimple size={18} weight="regular" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Swiss Education Card Column */}
          <div className="flex items-center border-t border-[var(--color-border-subtle)] px-6 py-12 lg:col-span-5 lg:border-t-0 lg:px-10 lg:py-24">
            <div className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-accent)]">
                  Education
                </span>
                <span className="rounded-md border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--color-foreground)]">
                  GPA {profile.education.gpa}
                </span>
              </div>

              <h2 className="mt-4 font-heading text-xl font-bold tracking-tight text-[var(--color-foreground)]">
                {profile.education.institution}
              </h2>
              <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
                {profile.education.diploma}
              </p>

              {/* Coursework Table */}
              <div className="mt-6 overflow-hidden rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-background)]/65">
                <div className="grid grid-cols-12 border-b border-[var(--color-border-subtle)] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                  <span className="col-span-7">Coursework</span>
                  <span className="col-span-5 text-right">Focus</span>
                </div>
                <ul className="divide-y divide-[var(--color-border-subtle)]">
                  {profile.education.coursework.map((course) => (
                    <li
                      key={course.name}
                      className="grid grid-cols-12 items-center gap-2 px-3.5 py-2.5 text-xs"
                    >
                      <span className="col-span-7 font-medium text-[var(--color-foreground)]">
                        {course.name}
                      </span>
                      <div className="col-span-5 flex flex-col items-end gap-1">
                        <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                          {course.track}
                        </span>
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[var(--color-border)]">
                          <div
                            className="h-full rounded-full bg-[var(--color-accent)]"
                            style={{ width: `${course.level}%` }}
                          />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Footer Meta */}
              <div className="mt-6 flex flex-col gap-1 border-t border-[var(--color-border-subtle)] pt-4 font-mono text-xs text-[var(--color-muted-foreground)]">
                <span>
                  Status: <strong className="font-medium text-[var(--color-foreground)]">{profile.education.year}</strong>
                </span>
                <span>
                  Specialisation:{" "}
                  <strong className="font-medium text-[var(--color-foreground)]">
                    {profile.education.specialisation}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
