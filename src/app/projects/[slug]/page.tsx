import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GithubLogo,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { projects, getProjectBySlug } from "@/data/projects";
import { ProjectPreviewGraphic } from "@/components/ProjectPreviewGraphic";
import { Reveal } from "@/components/Reveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <article className="bg-[var(--color-background)]">
      {/* Header Band */}
      <div className="border-b border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-[1160px] px-6 py-12 sm:py-16 lg:border-x lg:border-[var(--color-border-subtle)] lg:px-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
          >
            <ArrowLeft size={16} weight="regular" aria-hidden="true" />
            <span>Back to Selected Projects</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
                <span>Case Study {project.index}</span>
                <span className="text-[var(--color-border)]" aria-hidden="true">
                  /
                </span>
                <span className="text-[var(--color-muted-foreground)]">
                  {project.category} · {project.year}
                </span>
              </div>

              <h1 className="mt-3 font-heading text-3xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>
              <p className="mt-2 text-lg font-medium text-[var(--color-muted-foreground)]">
                {project.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--color-muted-foreground)]">
                {project.overview}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-on-accent)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
              >
                <GithubLogo size={17} weight="regular" aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm font-semibold text-[var(--color-foreground)] transition-colors duration-200 hover:border-[var(--color-accent)]/60"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Metrics Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4"
              >
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                  {metric.label}
                </div>
                <div className="mt-1 font-heading text-base font-bold text-[var(--color-foreground)]">
                  {metric.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visual Showcase Band */}
      <div className="border-b border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-[1160px] px-6 py-10 lg:border-x lg:border-[var(--color-border-subtle)] lg:px-10">
          <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-card)]">
            <ProjectPreviewGraphic slug={project.slug} />
          </div>
        </div>
      </div>

      {/* Case Study Deep Dive */}
      <div className="border-b border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-[1160px] lg:border-x lg:border-[var(--color-border-subtle)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Metadata & Stack */}
            <aside className="px-6 py-12 lg:col-span-4 lg:border-r lg:border-[var(--color-border-subtle)] lg:px-10 lg:py-16">
              <div className="space-y-8">
                <div>
                  <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                    Role
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-foreground)]">
                    {project.role}
                  </p>
                </div>

                <div>
                  <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                    Tech Stack
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li
                        key={tech}
                        className="whitespace-nowrap rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-2.5 py-1 font-mono text-xs text-[var(--color-foreground)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                    Repository
                  </h2>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 break-all font-mono text-xs text-[var(--color-muted-foreground)] underline decoration-[var(--color-border)] underline-offset-4 transition-colors duration-200 hover:text-[var(--color-foreground)]"
                  >
                    <span>{project.githubUrl.replace("https://", "")}</span>
                    <ArrowUpRight size={13} weight="regular" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Engineering Narrative */}
            <div className="space-y-12 border-t border-[var(--color-border-subtle)] px-6 py-12 lg:col-span-8 lg:border-t-0 lg:px-10 lg:py-16">
              <Reveal>
                <section>
                  <h2 className="font-heading text-xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-2xl">
                    Key Engineering Highlights
                  </h2>
                  <ul className="mt-5 space-y-3.5">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base">
                        <CheckCircle
                          size={18}
                          weight="fill"
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-[var(--color-accent)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delayMs={60}>
                <section className="border-t border-[var(--color-border-subtle)] pt-10">
                  <h2 className="font-heading text-xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-2xl">
                    System Architecture
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {project.architecture.map((point, idx) => (
                      <li
                        key={idx}
                        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base"
                      >
                        <span className="mr-2 font-mono text-xs font-medium text-[var(--color-accent)]">
                          0{idx + 1}
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal delayMs={100}>
                <section className="border-t border-[var(--color-border-subtle)] pt-10">
                  <h2 className="font-heading text-xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-2xl">
                    Challenges &amp; Solutions
                  </h2>
                  <div className="mt-5 space-y-4">
                    {project.challenges.map((entry, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-5"
                      >
                        <div className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-muted-foreground)]">
                          Challenge 0{idx + 1}
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-[var(--color-foreground)] sm:text-base">
                          {entry.challenge}
                        </p>
                        <div className="mt-4 border-t border-[var(--color-border-subtle)] pt-3">
                          <div className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--color-accent)]">
                            Engineering Solution
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base">
                            {entry.solution}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Next Project Navigation Band */}
      <div className="mx-auto max-w-[1160px] px-6 py-12 lg:border-x lg:border-[var(--color-border-subtle)] lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-muted-foreground)]">
              Next Case Study
            </div>
            <div className="mt-1 font-heading text-xl font-bold text-[var(--color-foreground)]">
              {nextProject.title} — {nextProject.tagline}
            </div>
          </div>
          <Link
            href={`/projects/${nextProject.slug}/`}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-5 py-3 text-sm font-semibold text-[var(--color-foreground)] transition-colors duration-200 hover:border-[var(--color-accent)]/60"
          >
            <span>Explore {nextProject.title}</span>
            <ArrowRight size={16} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
