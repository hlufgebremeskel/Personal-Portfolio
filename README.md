# Hluf Gebremeskel — Portfolio

Personal portfolio website for Hluf Gebremeskel, a final-year Software Engineering student at Mekelle University (Ethiopia), preparing for master's scholarships in AI or Machine Learning in Europe and for internships.

Current status: Phase 1 (foundation skeleton with design tokens, theme switching, typed data validation, and CI).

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
│  ├─ page.tsx            # Minimal Phase 1 verification page
│  └─ globals.css         # Tailwind v4 @theme tokens (dark default + light)
├─ components/
│  └─ layout/
│     ├─ theme-provider.tsx
│     └─ theme-toggle.tsx
├─ data/                  # Zod-validated source of truth for all site content
│  ├─ education.ts
│  ├─ experience.ts
│  ├─ index.ts
│  ├─ profile.ts
│  ├─ projects.ts
│  ├─ skills.ts
│  ├─ socials.ts
│  └─ types.ts
├─ lib/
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
