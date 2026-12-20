# Min Khant — Developer Portfolio

**Live Portfolio:** https://purebloodhuman.github.io

Personal software engineering portfolio showcasing full-stack web applications, project case studies, technical stack, and downloadable resume. Built with **Next.js (App Router, static export)**, **TypeScript**, and **Tailwind CSS**, deployed automatically to **GitHub Pages**.

## Links

- **Portfolio:** https://purebloodhuman.github.io
- **LinkedIn:** https://www.linkedin.com/in/minkhantmk/
- **GitHub:** https://github.com/Purebloodhuman
- **Email:** kmin36543@gmail.com

## Highlights

- **Theme:** Swiss Obsidian & Cobalt Dark (Dark default with Light Mode toggle)
- **Featured Case Studies:**
  - [EcoQuest](https://purebloodhuman.github.io/projects/ecoquest/) — Full-Stack Gamified Wellness Platform (`Node.js`, `Express`, `MySQL`, `JWT`)
  - [CueLingo Studio](https://purebloodhuman.github.io/projects/cuelingo-studio/) ([Live App](https://cuelingo-studio.vercel.app/)) — AI-Powered Subtitle Translation & Editing Studio (`React`, `Vite`, `Tailwind CSS`, `Gemini API`, `IndexedDB`, `Vitest`)
  - [TubeForge Studio](https://purebloodhuman.github.io/projects/tubeforge-studio/) ([Download Page](https://purebloodhuman.github.io/tubeforge-studio/)) — GPU-Accelerated Media Downloader & Whisper Subtitle Studio (`Python`, `FastAPI`, `React`, `Whisper CUDA`, `FFmpeg`, `pytest`)
- **Static Export Ready:** Pre-rendered HTML/CSS/JS with self-hosted Fontsource variable fonts (`Archivo`, `Space Grotesk`, `JetBrains Mono`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build & Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Customizing Content

- **Profile, Education & Skills:** `src/data/profile.ts`
- **Projects & Case Studies:** `src/data/projects.ts`
- **Downloadable Resume PDF:** Replace `public/Min_Khant_Resume.pdf` with your latest exported CV
- **Contact Form Provider (Optional):** Set GitHub repository variables `NEXT_PUBLIC_CONTACT_ENDPOINT` (Formspree or Web3Forms URL) and `NEXT_PUBLIC_WEB3FORMS_KEY` (if using Web3Forms). When unset, the form gracefully falls back to `mailto:kmin36543@gmail.com`.
