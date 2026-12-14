"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { List, X, ArrowUpRight } from "@phosphor-icons/react";
import { ThemeToggle } from "./ThemeToggle";
import { profile } from "@/data/profile";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border-subtle)] bg-[var(--color-background)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between px-6 lg:border-x lg:border-[var(--color-border-subtle)] lg:px-10">
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-tight text-[var(--color-foreground)] transition-opacity duration-200 hover:opacity-85"
        >
          {profile.name}
          <span className="text-[var(--color-accent)]">.</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-muted-foreground)] transition-colors duration-200 hover:text-[var(--color-foreground)]"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} weight="regular" aria-hidden="true" />
          </a>
          <ThemeToggle />
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-foreground)] transition-colors duration-200 hover:border-[var(--color-accent)]/60"
          >
            {mobileOpen ? (
              <X size={18} weight="regular" aria-hidden="true" />
            ) : (
              <List size={18} weight="regular" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--color-border-subtle)] bg-[var(--color-background)] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-base font-medium text-[var(--color-muted-foreground)] transition-colors duration-150 hover:bg-[var(--color-secondary)] hover:text-[var(--color-foreground)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-[var(--color-muted-foreground)] transition-colors duration-150 hover:bg-[var(--color-secondary)] hover:text-[var(--color-foreground)]"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
