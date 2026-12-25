# Hluf Gebremeskel — Portfolio

Personal portfolio website for Hluf Gebremeskel, a final-year Software Engineering student at Mekelle University (Ethiopia), preparing for master's scholarships in AI or Machine Learning in Europe and for internships.

Current status: Phase 3 (home page, `/projects` with accessible animated filters, `/projects/[slug]` with optional MDX case studies, and printable `/resume`). Contact form backend and GitHub repository feed are not connected yet.

## Setup

### Requirements

- Node.js 22+
- pnpm 12.x (`packageManager` in `package.json`)

### Local installation

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open `http://localhost:3000` in your browser. All variables in `.env.example` are optional during Phase 1.

## Scripts

| Script           | Purpose                                                      |
| ---------------- | ------------------------------------------------------------ |
| `pnpm dev`       | Start the Next.js development server                         |
| `pnpm build`     | Validate data at build time and create a production build    |
| `pnpm start`     | Serve the production build                                   |
| `pnpm lint`      | Run ESLint across the repository                             |
| `pnpm typecheck` | Run TypeScript strict type checking (`tsc --noEmit`)         |
| `pnpm test`      | Placeholder until Vitest is added in a later phase           |
| `pnpm format`    | Format files with Prettier and `prettier-plugin-tailwindcss` |

## Project structure

```text
.
├─ app/
│  ├─ layout.tsx          # Root layout, Google Fonts, ThemeProvider
│  ├─ page.tsx            # Home page
│  ├─ projects/
│  │  ├─ page.tsx         # All projects with accessible filter tabs
│  │  └─ [slug]/page.tsx  # Project detail and optional MDX case study
│  ├─ resume/
│  │  └─ page.tsx         # Online CV with A4 print styles and conditional PDF link
│  └─ globals.css         # Tailwind v4 @theme tokens and print stylesheet
├─ content/
│  └─ projects/
│     └─ blog-platform.mdx
├─ components/
│  ├─ layout/
│  │  ├─ home-shell.tsx
│  │  ├─ identity.tsx
│  │  ├─ mobile-header.tsx
│  │  ├─ section-nav.tsx
│  │  ├─ social-links.tsx
│  │  ├─ status-indicator.tsx
│  │  ├─ theme-provider.tsx
│  │  ├─ theme-toggle.tsx
│  │  └─ use-active-section.ts
│  ├─ path/
│  │  └─ the-path.tsx
│  ├─ sections/
│  │  ├─ about.tsx
│  │  ├─ at-a-glance.tsx
│  │  ├─ contact.tsx
│  │  ├─ education-experience.tsx
│  │  ├─ footer.tsx
│  │  ├─ project-cover.tsx
│  │  ├─ projects.tsx
│  │  └─ skills.tsx
│  └─ ui/
│     ├─ button.tsx
│     ├─ input.tsx
│     ├─ label.tsx
│     ├─ sheet.tsx
│     └─ textarea.tsx
├─ data/                  # Zod-validated source of truth for all site content
│  ├─ education.ts
│  ├─ experience.ts
│  ├─ index.ts
│  ├─ navigation.ts
│  ├─ profile.ts
│  ├─ projects.ts
│  ├─ skills.ts
│  ├─ socials.ts
│  └─ types.ts
├─ lib/
│  ├─ mdx.ts              # Zod-validated MDX loader and caseStudyAllowed guard
│  ├─ projects.ts         # Shared featured-first ordering and adjacent lookup
│  └─ utils.ts            # TODO sentinel helpers and class-name helper
├─ docs/
│  └─ TODO-CONTENT.md     # Log of every missing or unconfirmed content item
├─ .github/workflows/
│  └─ ci.yml              # Install, lint, typecheck, and build on push/PR
├─ .env.example
├─ AGENTS.md
└─ README.md
```

## Notes

- Missing content uses `"TODO"` in `/data` and is listed in `docs/TODO-CONTENT.md`. Helpers in `lib/utils.ts` ensure `"TODO"` values never appear on the site.
- Data files are validated with Zod on import, so invalid data fails `pnpm build` with a descriptive error naming the file and field path.
- Dark is the default theme; light mode is available via the theme toggle and persisted in `localStorage`.
