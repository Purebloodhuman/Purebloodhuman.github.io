export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  slug: "ecoquest" | "cuelingo-studio";
  index: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  overview: string;
  role: string;
  highlights: string[];
  architecture: string[];
  challenges: ProjectChallenge[];
  metrics: { label: string; value: string }[];
}

export const projects: ProjectItem[] = [
  {
    slug: "ecoquest",
    index: "01",
    title: "EcoQuest",
    tagline: "Full-Stack Gamified Wellness Platform",
    category: "Academic Full-Stack Project",
    year: "2025",
    summary:
      "A full-stack habit-tracking and wellness web platform combining daily progress tracking, gamification rewards, a virtual shop, and role-based admin controls.",
    stack: ["JavaScript", "Node.js", "Express.js", "MySQL", "HTML", "CSS", "JWT"],
    githubUrl: "https://github.com/Purebloodhuman/EcoQuest",
    overview:
      "EcoQuest was engineered to make sustainable daily habits engaging through game-inspired progression loops. Built from scratch on a Node.js/Express backend and relational MySQL database, the platform supports everyday users tracking habits and earning rewards alongside administrators managing platform content and users.",
    role: "Full-Stack Developer — Database Schema, REST APIs, Security & Frontend Integration",
    highlights: [
      "Built end-to-end habit tracking, experience/point progression, and a virtual shop where users redeem earned currency.",
      "Engineered a dedicated administrative dashboard for managing challenges, shop items, and user records.",
      "Implemented RESTful APIs with Express.js and parameterized MySQL queries for reliable persistence.",
      "Secured protected routes with JWT authentication and Role-Based Access Control (RBAC) separating standard users and administrators.",
      "Connected interactive frontend views to backend endpoints with clear feedback states and responsive layouts.",
    ],
    architecture: [
      "Layered Express.js backend separating route definitions, middleware (JWT verification & RBAC guards), controllers, and MySQL data models.",
      "Normalized relational MySQL schema modeling users, habits, completion logs, inventory items, and reward transactions.",
      "Stateless token-based session handling using signed JSON Web Tokens and password hashing.",
    ],
    challenges: [
      {
        challenge:
          "Preventing unauthorized access to admin endpoints and ensuring users can only mutate their own habit and inventory records.",
        solution:
          "Implemented reusable Express authentication and role-guard middleware that validates JWT signatures, verifies user ownership, and enforces role permissions before controller execution.",
      },
      {
        challenge:
          "Keeping virtual shop purchases and reward point balances consistent across concurrent or repeated requests.",
        solution:
          "Structured transactional MySQL queries with server-side balance validation before deducting points and inserting inventory items.",
      },
    ],
    metrics: [
      { label: "Architecture", value: "REST API + MVC" },
      { label: "Auth & Security", value: "JWT + RBAC" },
      { label: "Persistence", value: "Relational MySQL" },
    ],
  },
  {
    slug: "cuelingo-studio",
    index: "02",
    title: "CueLingo Studio",
    tagline: "AI-Powered Subtitle Translation & Editing Studio",
    category: "Personal Project · Successor to AI SRT Translator",
    year: "2026",
    summary:
      "A browser-based SRT translation and editing studio powered by Google's Gemini API—featuring atomic IndexedDB session storage, fault-tolerant batch recovery, local video preview, and a virtualized editor.",
    stack: ["React", "Vite", "Tailwind CSS", "Gemini API", "IndexedDB", "Vitest"],
    githubUrl: "https://github.com/Purebloodhuman/cuelingo-studio",
    liveUrl: "https://cuelingo-studio.vercel.app/",
    overview:
      "CueLingo Studio is the rebuilt successor to AI SRT Translator, designed for translating and refining feature-length `.srt` subtitle files directly in the browser without a backend. It pairs Google's Gemini API (`@google/genai`) with character-based batching, short-phrase deduplication, local video preview via generated WebVTT tracks, atomic IndexedDB persistence, and automated regression tests.",
    role: "Creator & Full-Stack Frontend Engineer — Translation Engine, Storage Architecture, Editor UX & Test Suite",
    highlights: [
      "Built a configurable Gemini translation engine supporting custom languages/models, pre-flight model checks, multi-key rate limiting (RPM & concurrency), and an optional 'Keep names in English' control.",
      "Engineered incremental batch delivery with recovery sweeps and selective retry of unfinished or interrupted cues without overwriting completed translations.",
      "Upgraded persistence from whole-session localStorage snapshots to atomic IndexedDB session writes (`idb`) with multi-tab stale-save conflict detection, while keeping API keys strictly in memory.",
      "Built a virtualized side-by-side subtitle editor (`react-virtuoso`) with local HTML5 video sync (WebVTT), click-to-seek cues, find/replace, pre-translation text cleaning, and range timestamp shifting.",
      "Added an automated Vitest + React Testing Library + `fake-indexeddb` test suite plus a virtual-clock CLI throughput simulator (`scripts/test_engine.js`).",
    ],
    architecture: [
      "Modular React 19 + Vite SPA separating translation engine utilities (`lib/` for batching, prompts, rate limiting, recovery, and SRT parsing), lifecycle hooks (`hooks/`), and reducer-driven state (`context/`).",
      "Client-first privacy model: subtitle sessions autosave locally in IndexedDB with revision guards, local video bytes never leave the browser, and Gemini API keys remain memory-only.",
      "Virtualized list rendering via `react-virtuoso` paired with an in-memory WebVTT track generator so large subtitle tracks edit smoothly alongside synchronized video playback.",
    ],
    challenges: [
      {
        challenge:
          "Whole-session localStorage writes risked data loss on large files or concurrent tabs, and storing API keys in persistent browser storage posed a security risk.",
        solution:
          "Migrated session persistence to atomic IndexedDB writes with revision conflict protection that warns stale tabs before overwriting newer work, and isolated API keys strictly to runtime memory.",
      },
      {
        challenge:
          "Translating thousands of cues efficiently while respecting Gemini API rate limits, avoiding redundant requests, and recovering cleanly from partial failures.",
        solution:
          "Implemented character-based batching with nearby dialogue context, short-phrase deduplication (preserving case and line breaks), configurable per-project RPM/concurrency caps, and incremental results with selective retry.",
      },
    ],
    metrics: [
      { label: "AI Pipeline", value: "Batching + Recovery" },
      { label: "Persistence", value: "Atomic IndexedDB" },
      { label: "Editor & QA", value: "Virtualized + Vitest" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
