import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-background)]">
      <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center lg:border-x lg:border-[var(--color-border-subtle)] lg:px-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="font-heading text-sm font-semibold text-[var(--color-foreground)]">
            {profile.name}
            <span className="text-[var(--color-accent)]">.</span>
          </span>
          <span className="hidden text-[var(--color-border)] sm:inline" aria-hidden="true">
            /
          </span>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
          >
            GitHub
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
          >
            LinkedIn
          </a>
          <Link
            href="#top"
            className="inline-flex items-center gap-1.5 text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
          >
            <span>Back to top</span>
            <ArrowUp size={14} weight="regular" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
