import type { Metadata } from "next";
import "@fontsource-variable/archivo";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Min Khant — Software Engineering Student & Full-Stack Developer",
    template: "%s | Min Khant",
  },
  description:
    "Portfolio of Min Khant, a Year 2 Software Engineering student at Singapore Polytechnic (GPA 3.81/4.00) building full-stack web applications, REST APIs, and AI-powered tools.",
  keywords: [
    "Min Khant",
    "Software Engineer",
    "Full-Stack Developer",
    "Singapore Polytechnic",
    "React",
    "Next.js",
    "Node.js",
    "Portfolio",
  ],
  authors: [{ name: "Min Khant", url: "https://github.com/Purebloodhuman" }],
  openGraph: {
    title: "Min Khant — Software Engineering Student & Full-Stack Developer",
    description:
      "Full-stack web applications, clean REST APIs, and practical AI tools built by Min Khant.",
    type: "website",
    locale: "en_SG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-[var(--color-background)] text-[var(--color-foreground)] selection:bg-[#2563EB]/25 selection:text-[var(--color-foreground)]">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-on-accent)]"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
