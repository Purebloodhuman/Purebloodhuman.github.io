import Link from "next/link";
import { ArrowUpRight, ArrowRight, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { ProjectPreviewGraphic } from "./ProjectPreviewGraphic";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-[var(--color-border-subtle)] bg-[var(--color-background)]"
    >
      <div className="mx-auto max-w-[1160px] px-6 py-16 sm:py-20 lg:border-x lg:border-[var(--color-border-subtle)] lg:px-10 lg:py-24">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
                  Selected Projects
                </h2>
                <span className="font-mono text-sm font-medium text-[var(--color-accent)]">
                  [0{projects.length}]
                </span>
              </div>
              <p className="mt-2 max-w-xl text-sm text-[var(--color-muted-foreground)] sm:text-base">
                Full-stack systems and AI-powered web tools engineered with clean architecture, security, and performance in mind.
              </p>
            </div>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
            >
              <span>All Repositories</span>
              <ArrowRight size={15} weight="regular" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, idx) => {
            const isFeaturedWide = projects.length % 2 === 1 && idx === projects.length - 1;
            return (
              <Reveal
                key={project.slug}
                delayMs={idx * 80}
                className={isFeaturedWide ? "md:col-span-2" : undefined}
              >
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] transition-colors duration-200 hover:border-[var(--color-accent)]/60 ${
                    isFeaturedWide ? "md:grid md:grid-cols-12" : ""
                  }`}
                >
                  <Link
                    href={`/projects/${project.slug}/`}
                    aria-label={`Read ${project.title} case study`}
                    className={`block focus-visible:outline-none ${
                      isFeaturedWide ? "md:col-span-6 md:h-full" : ""
                    }`}
                  >
                    <ProjectPreviewGraphic
                      slug={project.slug}
                      horizontal={isFeaturedWide}
                    />
                  </Link>

                  <div
                    className={`flex flex-1 flex-col p-6 ${
                      isFeaturedWide ? "md:col-span-6 md:p-7" : ""
                    }`}
                  >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                        {project.index} / {project.category}
                      </span>
                      <h3 className="mt-1 font-heading text-xl font-bold tracking-tight text-[var(--color-foreground)]">
                        <Link
                          href={`/projects/${project.slug}/`}
                          className="transition-colors duration-200 group-hover:text-[var(--color-accent)]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[var(--color-muted-foreground)]">
                        {project.tagline}
                      </p>
                    </div>

                    <Link
                      href={`/projects/${project.slug}/`}
                      aria-label={`Open ${project.title} case study`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-muted-foreground)] transition-colors duration-200 group-hover:border-[var(--color-accent)]/60 group-hover:text-[var(--color-foreground)]"
                    >
                      <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-muted-foreground)]">
                    {project.summary}
                  </p>

                  {/* Tech Stack Pills */}
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="whitespace-nowrap rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-background)] px-2.5 py-1 font-mono text-xs text-[var(--color-muted-foreground)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer Actions */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-4 text-sm">
                    <Link
                      href={`/projects/${project.slug}/`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-foreground)] transition-colors duration-200 hover:text-[var(--color-accent)]"
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={15} weight="bold" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[var(--color-accent)] transition-opacity duration-200 hover:opacity-80"
                        >
                          <span>Live App</span>
                          <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
                      >
                        <GithubLogo size={16} weight="regular" aria-hidden="true" />
                        <span>Source</span>
                      </a>
                    </div>
                  </div>
                </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
