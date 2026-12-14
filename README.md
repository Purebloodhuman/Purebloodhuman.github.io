# Min Khant — Developer Portfolio

Personal software engineering portfolio built with **Next.js (App Router, static export)**, **TypeScript**, **Tailwind CSS**, and **UI/UX Pro Max** (*Option 1 — Swiss Obsidian & Cobalt Dark*, with Light Mode toggle).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Static Export & Verification

```bash
npm run typecheck
npm run lint
npm run build
```

Static production files are exported to `./out/`.

## Hosting on GitHub Pages (`Purebloodhuman.github.io`)

1. Create a public GitHub repository named `Purebloodhuman.github.io`.
2. Push this project to the `main` branch.
3. In **Repository Settings → Pages**, set **Source** to **GitHub Actions**.
4. The workflow at `.github/workflows/deploy.yml` will automatically build `./out` and deploy to `https://purebloodhuman.github.io/`.

## Customizing Content

- **Profile, Education & Skills:** Edit `src/data/profile.ts`
- **Projects & Case Studies:** Edit `src/data/projects.ts`
- **Downloadable Resume PDF:** Replace `public/Min_Khant_Resume.pdf` with your latest exported CV
- **Contact Form Provider (Optional):** Add repository variables `NEXT_PUBLIC_CONTACT_ENDPOINT` (Formspree or Web3Forms URL) and `NEXT_PUBLIC_WEB3FORMS_KEY` (if using Web3Forms). When unset, the form gracefully falls back to `mailto:kmin36543@gmail.com`.
