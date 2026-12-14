export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  slug: "ecoquest" | "ai-srt-translator";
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
    slug: "ai-srt-translator",
    index: "02",
    title: "AI SRT Translator",
    tagline: "AI-Powered Subtitle Translation Web Application",
    category: "AI-Assisted Personal Project",
    year: "2025",
    summary:
      "A React web application integrating Google Gemini AI for automated multilingual subtitle translation with synchronized video playback and performance optimization.",
    stack: ["React", "JavaScript", "Tailwind CSS", "Gemini API"],
    githubUrl: "https://github.com/Purebloodhuman/AI_srt_translator",
    overview:
      "Translating long `.srt` subtitle files manually is slow and error-prone—especially when preserving strict timestamp formatting and natural pacing across languages. AI SRT Translator pairs Google Gemini AI with an interactive side-by-side workspace and synchronized video preview so creators can translate, inspect, and refine subtitles quickly.",
    role: "Creator & Frontend Engineer — React UI, Gemini API Pipeline & Performance Tuning",
    highlights: [
      "Integrated Google Gemini AI to translate parsed SRT subtitle blocks accurately across multiple languages while preserving cue structure.",
      "Built interactive subtitle editing features including live video synchronization, timestamp shifting/adjustments, and side-by-side original vs. translated views.",
      "Implemented translation caching to avoid redundant API calls for repeated phrases and re-runs.",
      "Designed API request batching to respect rate limits and preserve cross-line dialogue context.",
      "Applied list virtualization to keep editing smooth even on feature-length subtitle files with thousands of cues.",
    ],
    architecture: [
      "Client-side SRT parser and serializer preserving exact sequence numbering, `HH:MM:SS,mmm` timecodes, and multi-line cue formatting.",
      "Batched Gemini API translation pipeline with chunked requests, in-memory/local caching, and resilient error handling.",
      "Virtualized React subtitle table synchronized with HTML5 video timeupdate events for instant click-to-seek review.",
    ],
    challenges: [
      {
        challenge:
          "Translating hundreds or thousands of subtitle cues one-by-one hits API rate limits, slows down UX, and loses conversational context.",
        solution:
          "Grouped cues into context-preserving batches with structured response mapping and added a translation cache so identical or previously translated cues resolve instantaneously.",
      },
      {
        challenge:
          "Rendering thousands of editable subtitle rows simultaneously caused DOM lag and sluggish scrolling.",
        solution:
          "Integrated list virtualization so only visible cues mount in the DOM, maintaining crisp 60fps scrolling and instant inline edits.",
      },
    ],
    metrics: [
      { label: "AI Engine", value: "Google Gemini API" },
      { label: "Rendering", value: "Virtualized List" },
      { label: "Optimization", value: "Batching + Cache" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
