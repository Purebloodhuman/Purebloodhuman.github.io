"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Copy,
  Check,
  PaperPlaneTilt,
  GithubLogo,
  LinkedinLogo,
  DownloadSimple,
  ArrowUpRight,
  WarningCircle,
  CheckCircle,
} from "@phosphor-icons/react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Enter your name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email address (for example, name@company.com).";
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = "Enter a message of at least 10 characters.";
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setStatus("submitting");

    // If a Formspree / Web3Forms endpoint is configured, submit directly via fetch
    if (CONTACT_ENDPOINT) {
      try {
        const payload = WEB3FORMS_KEY
          ? {
              access_key: WEB3FORMS_KEY,
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
              subject: `Portfolio Inquiry from ${name.trim()}`,
            }
          : {
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
            };

        const response = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error("Form submission failed");
        }

        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        return;
      } catch {
        setStatus("error");
        return;
      }
    }

    // Static GitHub Pages fallback when no third-party form key is configured yet
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("fallback");
  };

  const errorEntries = Object.entries(errors) as [keyof FormErrors, string][];

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[var(--color-background)]"
    >
      <div className="mx-auto max-w-[1160px] lg:border-x lg:border-[var(--color-border-subtle)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Direct Contact & Resume Column */}
          <div className="flex flex-col justify-between px-6 py-16 sm:py-20 lg:col-span-5 lg:border-r lg:border-[var(--color-border-subtle)] lg:px-10 lg:py-24">
            <Reveal>
              <div className="flex items-center gap-3">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[var(--color-foreground)] sm:text-3xl">
                  Get in Touch
                </h2>
                <span className="font-mono text-sm font-medium text-[var(--color-accent)]">
                  [04]
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--color-muted-foreground)] sm:text-base">
                I am actively looking for Software Engineering and Full-Stack IT internship opportunities in Singapore. Feel free to reach out about roles, collaborations, or project questions.
              </p>

              {/* Copy Email Card */}
              <div className="mt-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-muted-foreground)]">
                  Direct Email
                </div>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="truncate font-mono text-sm font-medium text-[var(--color-foreground)] transition-colors duration-200 hover:text-[var(--color-accent)]"
                  >
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3 py-1.5 text-xs font-medium text-[var(--color-foreground)] transition-colors duration-200 hover:border-[var(--color-accent)]/60"
                  >
                    {copied ? (
                      <>
                        <Check size={14} weight="bold" aria-hidden="true" className="text-[var(--color-accent)]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} weight="regular" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied to clipboard." : ""}
                </span>
              </div>

              {/* Social & Resume Links */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 transition-colors duration-200 hover:border-[var(--color-accent)]/60"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubLogo size={18} weight="regular" aria-hidden="true" className="text-[var(--color-foreground)]" />
                    <span className="text-sm font-medium text-[var(--color-foreground)]">GitHub</span>
                  </div>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" className="text-[var(--color-muted-foreground)]" />
                </a>

                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 transition-colors duration-200 hover:border-[var(--color-accent)]/60"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinLogo size={18} weight="regular" aria-hidden="true" className="text-[var(--color-foreground)]" />
                    <span className="text-sm font-medium text-[var(--color-foreground)]">LinkedIn</span>
                  </div>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" className="text-[var(--color-muted-foreground)]" />
                </a>
              </div>

              <div className="mt-4">
                <a
                  href={profile.resumePath}
                  download="Min_Khant_Resume.pdf"
                  className="flex w-full items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 transition-colors duration-200 hover:border-[var(--color-accent)]/60"
                >
                  <div className="flex items-center gap-2.5">
                    <DownloadSimple size={18} weight="regular" aria-hidden="true" className="text-[var(--color-accent)]" />
                    <div>
                      <div className="text-sm font-semibold text-[var(--color-foreground)]">
                        Download Resume (PDF)
                      </div>
                      <div className="font-mono text-xs text-[var(--color-muted-foreground)]">
                        Min_Khant_Resume.pdf
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} weight="regular" aria-hidden="true" className="text-[var(--color-muted-foreground)]" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Accessible Contact Form Column */}
          <div className="border-t border-[var(--color-border-subtle)] px-6 py-16 sm:py-20 lg:col-span-7 lg:border-t-0 lg:px-10 lg:py-24">
            <Reveal delayMs={80}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8"
              >
                <h3 className="font-heading text-lg font-bold text-[var(--color-foreground)]">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
                  Fill in the details below and I&apos;ll get back to you promptly.
                </p>

                {/* UI/UX Pro Max Focusable Error Summary */}
                {errorEntries.length > 0 && (
                  <div
                    ref={errorSummaryRef}
                    role="alert"
                    tabIndex={-1}
                    aria-labelledby="contact-error-summary-title"
                    className="mt-5 rounded-lg border border-[var(--color-destructive)]/50 bg-[var(--color-destructive-soft)] p-4 focus:outline-none"
                  >
                    <div className="flex items-center gap-2">
                      <WarningCircle
                        size={18}
                        weight="fill"
                        aria-hidden="true"
                        className="shrink-0 text-[var(--color-destructive)]"
                      />
                      <h4
                        id="contact-error-summary-title"
                        className="text-sm font-semibold text-[var(--color-foreground)]"
                      >
                        Please fix the following before sending:
                      </h4>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-6 text-sm">
                      {errorEntries.map(([field, msg]) => (
                        <li key={field}>
                          <a
                            href={`#contact-${field}`}
                            className="underline decoration-[var(--color-destructive)] underline-offset-2 hover:text-[var(--color-accent)]"
                          >
                            {msg}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Success / Fallback / Network Error Status */}
                {status === "success" && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-lg border border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)] p-4 text-sm text-[var(--color-foreground)]"
                  >
                    <CheckCircle
                      size={18}
                      weight="fill"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                    />
                    <span>Message sent! Thank you for reaching out—I&apos;ll reply soon.</span>
                  </div>
                )}

                {status === "fallback" && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-lg border border-[var(--color-accent)]/40 bg-[var(--color-accent-soft)] p-4 text-sm text-[var(--color-foreground)]"
                  >
                    <CheckCircle
                      size={18}
                      weight="fill"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[var(--color-accent)]"
                    />
                    <span>
                      Your default email app was opened with your message pre-filled to{" "}
                      <span className="font-mono">{profile.email}</span>. You can also copy the address on the left.
                    </span>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-lg border border-[var(--color-destructive)]/50 bg-[var(--color-destructive-soft)] p-4 text-sm text-[var(--color-foreground)]"
                  >
                    <WarningCircle
                      size={18}
                      weight="fill"
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[var(--color-destructive)]"
                    />
                    <span>
                      Something went wrong sending the form. Please email me directly at{" "}
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-mono underline underline-offset-2"
                      >
                        {profile.email}
                      </a>
                      .
                    </span>
                  </div>
                )}

                <div className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[var(--color-foreground)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="Your name"
                      className="mt-2 block w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/60 transition-colors duration-150 focus:border-[var(--color-accent)]"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs font-medium text-[var(--color-destructive)]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[var(--color-foreground)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      placeholder="you@company.com"
                      className="mt-2 block w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/60 transition-colors duration-150 focus:border-[var(--color-accent)]"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs font-medium text-[var(--color-destructive)]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[var(--color-foreground)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      placeholder="Tell me about the internship role, team, or project..."
                      className="mt-2 block w-full resize-y rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-foreground)] placeholder:text-[var(--color-muted-foreground)]/60 transition-colors duration-150 focus:border-[var(--color-accent)]"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs font-medium text-[var(--color-destructive)]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[var(--color-on-accent)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <PaperPlaneTilt size={16} weight="bold" aria-hidden="true" />
                    <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
