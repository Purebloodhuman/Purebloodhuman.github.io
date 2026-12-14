# Portfolio Website Plan — Min Khant

## 1. Project Overview & Goals
Build a fast, modern, minimal developer portfolio website for **Min Khant** (Year 2 Software Engineering student at Singapore Polytechnic, GPA 3.81/4.00) to showcase full-stack engineering skills, featured project case studies, and a downloadable resume for **Software Engineering / IT internship** applications.

- **Target Audience:** Tech recruiters, engineering managers, and internship coordinators.
- **Hosting Target:** **GitHub Pages** (100% static export deployed automatically via GitHub Actions).
- **Design Intelligence:** Driven by the **UI/UX Pro Max** skill (installed globally at `C:\Users\kmin3\.gemini\config\skills\ui-ux-pro-max\`) with the persisted Master Design System at `design-system/min-khant-portfolio/MASTER.md`.
- **Locked Theme:** **Option 1 — Swiss Obsidian & Cobalt Dark** (Dark default + Light Mode toggle).
- **Target GitHub Repo:** `Purebloodhuman.github.io` (root URL `https://purebloodhuman.github.io/`).
- **Content Adjustment Note:** Public bio generalized for **Software Engineering / Full-Stack IT internships** (no company-specific MOBOT mention).

---

## 2. Tech Stack & Static Architecture (GitHub Pages Ready)

| Layer | Choice | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) with `output: 'export'` | Modern React DX with 100% static HTML/CSS/JS output (`out/`) for GitHub Pages |
| **Language** | TypeScript | Type-safe data models for projects, skills, and components |
| **Styling** | Tailwind CSS + Semantic CSS Variables | Utility-first styling mapped to `MASTER.md` tokens for Light & Dark modes |
| **Theming** | `next-themes` | Flicker-free Light / Dark / System mode switching |
| **Icons** | `@phosphor-icons/react` | UI/UX Pro Max default vector icon family (consistent `regular` stroke, zero emojis) |
| **Typography** | `Archivo` + `Space Grotesk` (+ `JetBrains Mono` for tags) via `next/font/google` | Self-hosted, zero-CLS fonts matching `MASTER.md` |
| **Motion** | GSAP (`ScrollTrigger`) or lightweight reduced-motion-safe reveal | Subtle `300–350ms` scroll reveals (`y: 12px`, `power1.out`) per `MASTER.md` |
| **Contact Form** | Formspree / Web3Forms + `mailto:` fallback | Works on static GitHub Pages without a custom backend server |
| **Deployment** | GitHub Actions (`actions/deploy-pages`) | Automatic build & deploy on push to `main` |

### Key GitHub Pages Technical Considerations
- `next.config.ts` configured with `output: 'export'` and `images: { unoptimized: true }`.
- Dynamic project case-study routes (`/projects/[slug]`) pre-rendered via `generateStaticParams()`.
- Configurable `basePath` / `assetPrefix` via environment variable so deployment works seamlessly whether hosted at `https://purebloodhuman.github.io/` (user repo) or `https://purebloodhuman.github.io/<repo-name>/` (project repo).
- Include `public/.nojekyll` so GitHub Pages serves `_next/` static assets cleanly.

---

## 3. UI/UX Pro Max Design System (`MASTER.md`)

Persisted Source of Truth: [`design-system/min-khant-portfolio/MASTER.md`](design-system/min-khant-portfolio/MASTER.md)
- **Design Dials:** `Variance 3/10` (Centered / Minimal) · `Motion 3/10` (Subtle) · `Density 3/10` (Spacious)
- **Style:** **Minimalism & Swiss Style** (Light supported · Dark supported)
- **Page Pattern:** **Scroll-Triggered Storytelling** — progressive narrative flow with mini-CTAs per section and a final contact CTA, keeping complete DOM reading order and immediate readability when `prefers-reduced-motion: reduce` is enabled.

### Color Tokens (Light + Dark Contrast Parity ≥ 4.5:1)
- **Light Mode (from `MASTER.md`):**
  - Background: `#FAFAFA` (`--color-background`) · Card: `#FFFFFF` (`--color-card`)
  - Foreground: `#09090B` (`--color-foreground`) · Primary: `#18181B` (`--color-primary`) · Secondary: `#3F3F46`
  - Muted Surface: `#E8ECF0` · Muted Text: `#475569` · Border: `#E4E4E7`
  - Accent / CTA: `#2563EB` (`--color-accent`, white text on accent) · Destructive: `#DC2626`
- **Dark Mode (OLED/Charcoal Parity):**
  - Background: `#09090B` · Card: `#121215` · Muted Surface: `#1C1C21`
  - Foreground: `#FAFAFA` · Muted Text: `#A1A1AA` (≥ 4.5:1 contrast) · Border: `#27272A`
  - Accent / CTA: `#3B82F6` (accessible high-contrast blue on dark) · Destructive: `#EF4444`

### Typography & Spacing Scale
- **Headings:** `Archivo` (`next/font/google`, weights 400–700)
- **Body:** `Space Grotesk` (`next/font/google`, weights 400–700)
- **Code / Tech Chips (accent):** `JetBrains Mono`
- **Spacious Spacing Scale (`MASTER.md`):** `4px / 8px / 24px / 32px / 48px / 64px / 96px` (`--space-xs` through `--space-3xl`)

### UI/UX Pro Max Guardrails & Anti-Patterns
- **No emojis as structural icons** — use `@phosphor-icons/react` exclusively (`aria-hidden="true"` when decorative beside text; `aria-label` on icon-only controls).
- **Accessible Keyboard Focus** — `focus-visible:ring-2 focus-visible:ring-offset-2` across all interactive controls; `scroll-margin-top` on anchor sections so the sticky navbar never obscures focused elements.
- **Stable Interactions** — `cursor-pointer` on clickable elements, `150–250ms` smooth transitions, no layout-shifting hover transforms.
- **Accessible Form Validation** — Focusable Error Summary (`role="alert"`, `tabIndex={-1}`) at top of the contact form linking to each invalid input + inline error messages connected via `aria-describedby`.
- **Anti-Patterns Avoided** — No corporate templates, no generic layouts, no invisible-by-default SEO content, no low-contrast muted text.

---

## 4. Site Structure & Content Map

### 4.1 Navigation Bar (Sticky, Translucent Blur)
- Left: Minimal wordmark (`Min Khant`)
- Center/Right: Anchor links (`About`, `Projects`, `Contact`), `Resume` link, and **Light/Dark toggle** button
- Mobile: Clean accessible drawer/menu (`List` / `X` Phosphor icons, keyboard escapable)

### 4.2 Hero Section (Intro Hook)
- Status pill: `"Available for Software Engineering Internships · Singapore"`
- Headline: **Min Khant** — *Software Engineering Student & Full-Stack Developer*
- Short intro: Building reliable full-stack web apps, clean REST APIs, and AI-powered tools with React, Node.js, and SQL databases.
- Primary CTAs:
  1. **View Projects** (Primary `#2563EB` button → `#projects`)
  2. **Download Resume** (Secondary outlined button → `Min_Khant_Resume.pdf`)
  3. **Get in Touch** (Subtle link/button → `#contact`)
- Quick social links: GitHub (`Purebloodhuman`), LinkedIn (`minkhantmk`), Email (`kmin36543@gmail.com`)

### 4.3 About, Education & Skills (`#about`)
- **About Me:** Concise 2-paragraph overview highlighting full-stack development, database design, automated testing (Playwright), and pragmatic AI-assisted engineering workflows.
- **Education Card:**
  - **Singapore Polytechnic** — Diploma in Information Technology *(Specialisation: Software Engineering)*
  - **GPA:** `3.81 / 4.00` (Year 2)
  - **Relevant Coursework:** Web Application Development, Software Engineering, Database Management, Software Testing, Agile Software Development
- **Technical Skills (Compact Categorized Grid):**
  - *Languages:* JavaScript, TypeScript, Python, Java, SQL, HTML, CSS
  - *Frameworks & Web:* React.js, Next.js, Node.js, Express.js, Django, Tailwind CSS, REST APIs
  - *Databases:* MySQL, PostgreSQL
  - *Tools & Testing:* Git, GitHub, VS Code, Postman, Playwright
  - *Practices:* Agile/Scrum, Software Testing, Database Design, AI-Assisted Development

### 4.4 Featured Projects & Case Studies (`#projects` + `/projects/[slug]`)
Each project displays as a clean, spacious Swiss-grid card on the homepage with a tailored visual preview, summary, key highlights, tech stack tags, **GitHub Repo** link (`ArrowSquareOut` icon), and **Read Case Study** link to a pre-rendered detail page.

1. **EcoQuest — Full-Stack Gamified Wellness Platform** *(Academic Project)*
   - **Repo:** `https://github.com/Purebloodhuman/EcoQuest`
   - **Stack:** JavaScript, Node.js, Express.js, MySQL, HTML, CSS
   - **Case Study Highlights:** Habit tracking, gamification loop, virtual shop, admin dashboard, RESTful API architecture, JWT authentication, and Role-Based Access Control (RBAC).

2. **AI SRT Translator — AI-Powered Subtitle Translation Web App** *(Personal Project)*
   - **Repo:** `https://github.com/Purebloodhuman/AI_srt_translator`
   - **Stack:** React, JavaScript, Tailwind CSS, Gemini API
   - **Case Study Highlights:** Automated multilingual subtitle translation via Google Gemini AI, synchronized video preview, timestamp adjustment tools, side-by-side editor, plus performance engineering (translation caching, API request batching, list virtualization).

*(Data-driven via `src/data/projects.ts` so adding future projects, live demo links, or screenshots only requires editing one file.)*

### 4.5 Downloadable Resume / CV
- Prominent Resume CTA integrated in Navbar, Hero, and Contact section.
- Serves a static PDF from `public/Min_Khant_Resume.pdf` with both **Preview** (new tab) and **Download** options (respecting `basePath` when deployed to a GitHub project subpath).

### 4.6 Contact Form & Social Links (`#contact`)
- Two-column layout:
  - **Left:** Internship/project inquiry note, one-click **Copy Email** (`kmin36543@gmail.com`) with accessible live confirmation, and direct **GitHub** & **LinkedIn** links. *(Phone number kept off public HTML for privacy, remaining in the downloadable PDF resume.)*
  - **Right:** Accessible contact form (`Name`, `Email`, `Message`) implementing UI/UX Pro Max validation (focusable error summary + inline `aria-describedby` errors, loading/success/error states), powered by **Web3Forms** or **Formspree** via `NEXT_PUBLIC_CONTACT_ENDPOINT` with a graceful `mailto:` fallback.

### 4.7 Footer
- Minimal single-row footer with `© 2026 Min Khant`, quick navigation links, and back-to-top anchor.

---

## 5. Planned Folder Structure

```text
portfolio/
├── .agents/
│   └── skills/                 # Installed UI/UX Pro Max & companion skills
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages CI/CD build & deploy
├── design-system/
│   └── min-khant-portfolio/
│       ├── MASTER.md           # Global UI/UX Pro Max Design System Source of Truth
│       └── pages/              # Optional per-page design overrides
├── public/
│   ├── .nojekyll               # Ensure _next/ assets serve on GitHub Pages
│   ├── Min_Khant_Resume.pdf    # Downloadable CV
│   └── images/                 # Project screenshots / previews
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Archivo + Space Grotesk + JetBrains Mono, SEO metadata, ThemeProvider
│   │   ├── page.tsx            # Main landing page
│   │   ├── globals.css         # Tailwind + MASTER.md light/dark CSS tokens
│   │   └── projects/
│   │       └── [slug]/
│   │           └── page.tsx    # Static project case study pages
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── RevealSection.tsx   # Subtle scroll reveal respecting prefers-reduced-motion
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── data/
│       ├── profile.ts          # Bio, education, skills, social links
│       └── projects.ts         # Structured projects & case study details
├── next.config.ts              # output: 'export', basePath handling
├── package.json
└── plan.md
```

---

## 6. Implementation Roadmap

- [x] **Phase 0: UI/UX Pro Max Skill & Design System Setup**
  - Installed `ui-ux-pro-max` globally at `C:\Users\kmin3\.gemini\config\skills\ui-ux-pro-max\` and cleaned up workspace-local `.agents/`.
  - Persisted [`design-system/min-khant-portfolio/MASTER.md`](design-system/min-khant-portfolio/MASTER.md) locked to **Option 1 — Swiss Obsidian & Cobalt Dark** (Dark default + Light toggle).
- [x] **Phase 1: Project Setup & Static Export Config**
  - Initialized Next.js 15 + TypeScript + Tailwind CSS v4 with `next-themes` and `@phosphor-icons/react`.
  - Configured `next.config.ts` with `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`, and added `public/.nojekyll`.
- [x] **Phase 2: Design Tokens, Fonts & Shared Layout**
  - Implemented Option 1 Dark & Light CSS tokens in `src/app/globals.css`.
  - Configured `Archivo`, `Space Grotesk`, and `JetBrains Mono` via `next/font/google` in `src/app/layout.tsx`.
  - Built `ThemeProvider`, `Navbar`, `ThemeToggle`, `Reveal`, and `Footer`.
- [x] **Phase 3: Data Layer**
  - Populated `src/data/profile.ts` and `src/data/projects.ts` with generalized internship bio, Singapore Polytechnic education, skills, and structured case studies.
  - Generated generalized ATS-ready `public/Min_Khant_Resume.pdf`.
- [x] **Phase 4: Landing Page Sections**
  - Built `Hero` (with Education card), `Projects` (with vector UI previews), `About` (Bio + Engineering Principles + Technical Stack), and accessible `Contact` (focusable error summary + inline `aria-describedby` validation + copy-email + Formspree/Web3Forms/`mailto:` fallback).
- [x] **Phase 5: Project Case Study Pages**
  - Implemented `/projects/[slug]` with `generateStaticParams()` for `ecoquest` and `ai-srt-translator`.
- [x] **Phase 6: GitHub Actions Workflow & UI/UX Pro Max Pre-Delivery QA**
  - Added `.github/workflows/deploy.yml` for `Purebloodhuman.github.io` GitHub Pages deployment.
  - Passed `npm run typecheck`, `npm run lint`, and `npm run build` (`out/` export) with zero errors.
  - Verified Dark Mode, Light Mode toggle, Contact Form error summary, `/projects/ecoquest/`, and `375px` mobile layout in live browser QA with zero console or network errors.

---

## 7. Verification Plan (UI/UX Pro Max Pre-Delivery Checklist)
1. **Static Export & Code Quality:**
   - `npx tsc --noEmit` and `npm run lint` pass with zero errors.
   - `npm run build` outputs clean static files in `out/` (`index.html`, `projects/ecoquest/index.html`, `projects/ai-srt-translator/index.html`).
2. **Visual & Accessibility Audit (Light + Dark Modes):**
   - Zero emojis used as icons; consistent `@phosphor-icons/react` iconography.
   - Text contrast ≥ 4.5:1 in both Light and Dark modes; borders/dividers visible in both themes.
   - Visible `focus-visible` keyboard focus rings; sticky navbar never obscures anchored/focused elements.
   - `prefers-reduced-motion` disables motion and renders final readable state immediately.
   - Contact form announces errors via focusable error summary + inline `aria-describedby`.
   - Responsive verified at **375px, 768px, 1024px, 1440px** with zero horizontal overflow.

---

## 8. Quick Confirmations Before Building
Before I start Phase 1, please confirm (or say **"proceed with defaults"**):
1. **GitHub repo name:** Root site (`Purebloodhuman.github.io`) or project repo (e.g., `Purebloodhuman/portfolio`)?
2. **Resume PDF:** Keep the bio generalized for all internships, and will you add a general PDF to `public/Min_Khant_Resume.pdf`?
3. **Contact form:** Prefer **Web3Forms**, **Formspree**, or a ready-to-wire form with a `mailto:` fallback for now?
4. **Design system check:** Are you happy with the generated **Minimalism & Swiss Style** design system (**Archivo + Space Grotesk**, Monochrome + `#2563EB` Blue accent, Phosphor icons) in `MASTER.md`?
