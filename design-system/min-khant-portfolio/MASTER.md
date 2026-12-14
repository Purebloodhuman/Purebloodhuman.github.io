# Design System Master File — Option 1: Swiss Obsidian & Cobalt Dark

> **LOGIC:** When building a specific page, first check `design-system/min-khant-portfolio/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Min Khant Portfolio (`Purebloodhuman.github.io`)
**Selected Theme:** Option 1 — **Swiss Obsidian & Cobalt Dark** (Dark default + Light Mode toggle)
**Category:** Portfolio / Software Engineering
**Design Dials:** Variance 3/10 (Centered / Minimal) | Motion 3/10 (Subtle) | Density 3/10 (Spacious)

---

## Global Rules

### Color Palette — Dark Mode (Default)

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Background | `#09090B` | `--color-background` |
| Foreground | `#FAFAFA` | `--color-foreground` |
| Surface / Card | `#121215` | `--color-card` |
| Card Foreground | `#FAFAFA` | `--color-card-foreground` |
| Primary | `#FAFAFA` | `--color-primary` |
| On Primary | `#09090B` | `--color-on-primary` |
| Secondary | `#1C1C21` | `--color-secondary` |
| On Secondary | `#FAFAFA` | `--color-on-secondary` |
| Accent / CTA | `#2563EB` | `--color-accent` |
| Accent Hover | `#3B82F6` | `--color-accent-hover` |
| On Accent / CTA | `#FFFFFF` | `--color-on-accent` |
| Muted | `#18181B` | `--color-muted` |
| Muted Foreground | `#A1A1AA` | `--color-muted-foreground` |
| Border / Grid Hairline | `#27272A` | `--color-border` |
| Subtle Border | `#1E1E22` | `--color-border-subtle` |
| Destructive | `#EF4444` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Focus Ring | `#3B82F6` | `--color-ring` |

### Color Palette — Light Mode (Toggle)

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Background | `#FAFAFA` | `--color-background` |
| Foreground | `#09090B` | `--color-foreground` |
| Surface / Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#09090B` | `--color-card-foreground` |
| Primary | `#18181B` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#F4F4F5` | `--color-secondary` |
| On Secondary | `#18181B` | `--color-on-secondary` |
| Accent / CTA | `#2563EB` | `--color-accent` |
| Accent Hover | `#1D4ED8` | `--color-accent-hover` |
| On Accent / CTA | `#FFFFFF` | `--color-on-accent` |
| Muted | `#E8ECF0` | `--color-muted` |
| Muted Foreground | `#475569` | `--color-muted-foreground` |
| Border / Grid Hairline | `#E4E4E7` | `--color-border` |
| Subtle Border | `#ECECEF` | `--color-border-subtle` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Focus Ring | `#2563EB` | `--color-ring` |

**Color Notes:** Architectural Swiss monochrome grid + vivid Cobalt Blue accent (`#2563EB` / `#3B82F6`), maintaining ≥ 4.5:1 normal text contrast in both Dark and Light themes.

### Typography (`next/font/google`)
- **Heading Font:** `Archivo` (weights 500, 600, 700) — tight Swiss tracking
- **Body Font:** `Space Grotesk` (weights 400, 500, 600, 700) — crisp geometric legibility
- **Mono Font:** `JetBrains Mono` (weights 400, 500) — section index counters (`[02]`), GPA badge, coursework labels, tech stack chips

### Spacing Scale (Spacious — 3/10 Density)
| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` | Tight inline gaps |
| `--space-sm` | `8px` | Icon gaps, chips |
| `--space-md` | `24px` | Standard card padding |
| `--space-lg` | `32px` | Major card padding / section sub-gaps |
| `--space-xl` | `48px` | Split-column gaps |
| `--space-2xl` | `64px` | Section padding |
| `--space-3xl` | `96px` | Hero padding |

### Signature Architectural Details (Option 1)
- **Swiss Grid Hairlines:** Subtle vertical and horizontal `1px` structural borders dividing navbar, hero left/right split, and major sections (inspired directly by the approved Option 1 preview).
- **Wordmark:** `Min Khant` followed by a crisp Cobalt Blue period (`.`).
- **Hero Split Layout:** Left column holds availability pill (with Cobalt dot), bold `Min Khant` headline, role subtitle, concise bio, primary Cobalt `View Projects` CTA + outlined `Download Resume` CTA, and minimal `GitHub / LinkedIn / Email` row. Right column holds the structured **Education Card** (`Singapore Polytechnic`, `Diploma in Information Technology`, `GPA 3.81 / 4.00`, coursework highlights, `Specialisation: Software Engineering`).
- **Selected Projects `[02]`:** Section header with monospace counter badge and structured 2-column hairline cards containing crisp SVG/CSS UI wireframes for `EcoQuest` and `AI SRT Translator`, arrow indicators, and case study links.

---

## Motion & Accessibility Rules
- **Motion:** Subtle `300–350ms` viewport reveal (`y: 12px`, `ease-out`) strictly gated by `prefers-reduced-motion: reduce` and never hiding SSR content for crawlers.
- **Icons:** `@phosphor-icons/react` exclusively (no emojis as structural icons; `aria-hidden="true"` on decorative icons beside text; `aria-label` on icon-only controls).
- **Focus:** `focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2` on all interactive controls; `scroll-mt-24` on anchored sections so sticky navbar never obscures headings or focused targets.
- **Forms:** Focusable Error Summary (`role="alert"`, `tabIndex={-1}`, linking to each invalid input) + per-field inline errors linked via `aria-describedby`.

---

## Pre-Delivery Checklist
- [ ] No emojis as structural icons (`@phosphor-icons/react` used consistently)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Smooth `150–250ms` transitions without layout-shifting hover transforms
- [ ] Contrast ≥ 4.5:1 verified in both Dark and Light modes
- [ ] Visible keyboard `focus-visible` rings & skip-to-content link
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive verified at `375px`, `768px`, `1024px`, `1440px` with zero horizontal overflow
- [ ] Clean static export (`out/`) with `public/.nojekyll`
