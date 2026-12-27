# Hluf Gebremeskel — Portfolio

Personal portfolio website for Hluf Gebremeskel, a final-year Software Engineering student at Mekelle University (Ethiopia), preparing for master's scholarships in AI or Machine Learning in Europe and for internships.

Current status: Redesigned pure-black 5-page portfolio (`/`, `/about`, `/projects`, `/resume`, `/contact`) plus `/projects/[slug]` with shared global header and footer, scroll-drawn SVG timeline on `/about`, live GitHub repository feed, working contact API (Resend + Telegram), SEO metadata, Open Graph image, sitemap, robots, JSON-LD, security headers, and optional analytics.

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

Open `http://localhost:3000` in your browser. All variables in `.env.example` are optional for local development: without API keys, the contact endpoint returns a clear `503` "not configured" error and `/projects` falls back quietly to static repository links.

### Environment setup

1. **Resend (email notifications)**
   - Create an account at https://resend.com and generate an API key in the dashboard (`RESEND_API_KEY`).
   - Verify a sender domain (or use Resend's sandbox sender `onboarding@resend.dev` for initial testing) and set `CONTACT_FROM_EMAIL`.
   - Set `CONTACT_TO_EMAIL` to the inbox that should receive messages.

2. **Telegram bot (instant notifications)**
   - Message `@BotFather` on Telegram, run `/newbot`, follow the prompts, and copy the HTTP API token into `TELEGRAM_BOT_TOKEN`.
   - Open a chat with your new bot and send any message (for example, `hi`).
   - Visit `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates` in your browser or with `curl`, find `"chat":{"id":...}` in the JSON response, and set that number as `TELEGRAM_CHAT_ID`.
   - Never commit `TELEGRAM_BOT_TOKEN` or share the `getUpdates` URL publicly.

3. **GitHub token (optional, read-only public data)**
   - Open GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens.
   - Create a token scoped strictly to public repositories with no write permissions (`Repository access`: Public Repositories (read-only)).
   - Set it as `GITHUB_TOKEN`. If omitted, the server still requests public data unauthenticated and falls back quietly to static links on rate-limit or network errors.

4. **Cloudflare Turnstile (optional)**
   - In the Cloudflare dashboard, create a Turnstile widget for your domain and copy the secret key into `TURNSTILE_SECRET_KEY`.
   - Server verification runs only when `TURNSTILE_SECRET_KEY` is set. Note: if you enable this key, also wire a client widget that sends `turnstileToken` in the contact POST payload.

5. **Canonical URL and optional analytics**
   - Set `NEXT_PUBLIC_SITE_URL` to your production origin (for example, `https://your-domain.com`).
   - Set `NEXT_PUBLIC_ENABLE_ANALYTICS=true` only after enabling Web Analytics on Vercel.

## Scripts

| Script           | Purpose                                                      |
| ---------------- | ------------------------------------------------------------ |
| `pnpm dev`       | Start the Next.js development server                         |
| `pnpm build`     | Validate data at build time and create a production build    |
| `pnpm start`     | Serve the production build                                   |
| `pnpm lint`      | Run ESLint across the repository                             |
| `pnpm typecheck` | Run TypeScript strict type checking (`tsc --noEmit`)         |
| `pnpm test`      | Run Vitest unit tests (`vitest run`)                         |
| `pnpm test:e2e`  | Run Playwright E2E, axe-core, and responsive tests           |
| `pnpm format`    | Format files with Prettier and `prettier-plugin-tailwindcss` |

## Project structure

```text
.
├─ app/
│  ├─ api/contact/route.ts # Server-side contact endpoint (Zod, spam checks, Resend, Telegram)
│  ├─ about/page.tsx       # Bio, At a glance, scroll-drawn Path, skills, languages
│  ├─ contact/page.tsx     # Dedicated contact page with copy-email button and form
│  ├─ layout.tsx           # Root layout, Google Fonts, ThemeProvider, metadata, analytics
│  ├─ not-found.tsx        # Custom 404 page
│  ├─ page.tsx             # Home hero, key facts, selected work, core stack + JSON-LD
│  ├─ opengraph-image.tsx  # Dynamic 1200x630 pure-black Open Graph PNG
│  ├─ sitemap.ts           # Generated XML sitemap
│  ├─ robots.ts            # Robots rules
│  ├─ projects/
│  │  ├─ page.tsx          # All projects, filters, and From GitHub section
│  │  └─ [slug]/page.tsx   # Project detail and optional MDX case study
│  ├─ resume/
│  │  └─ page.tsx          # Online CV with A4 print styles and conditional PDF link
│  └─ globals.css          # Tailwind v4 pure-black/white @theme tokens and print CSS
├─ content/
│  └─ projects/
│     └─ blog-platform.mdx
├─ components/
│  ├─ layout/
│  │  ├─ analytics.tsx
│  │  ├─ home-shell.tsx
│  │  ├─ identity.tsx
│  │  ├─ mobile-header.tsx
│  │  ├─ section-nav.tsx
│  │  ├─ social-links.tsx
│  │  ├─ status-indicator.tsx
│  │  ├─ subpage-header.tsx
│  │  ├─ theme-provider.tsx
│  │  ├─ theme-toggle.tsx
│  │  └─ use-active-section.ts
│  ├─ path/
│  │  └─ the-path.tsx
│  ├─ projects/
│  │  ├─ github-repos.tsx
│  │  ├─ mdx-components.tsx
│  │  └─ projects-browser.tsx
│  ├─ resume/
│  │  └─ print-button.tsx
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
│  ├─ contact.ts          # Shared Zod schemas and timing constants for contact form
│  ├─ github.ts           # Server GitHub API fetcher with 1h revalidation and fallback
│  ├─ mail.ts             # Server-only Resend email sender
│  ├─ mdx.ts              # Zod-validated MDX loader and caseStudyAllowed guard
│  ├─ projects.ts         # Shared featured-first ordering and adjacent lookup
│  ├─ seo.ts              # Metadata, canonical URL, and Person JSON-LD helpers
│  ├─ telegram.ts         # Server-only Telegram Bot API sender (fetch)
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
- Contact API rate limiting uses an in-memory map as a best-effort limit per server instance (5 requests per 15 minutes per IP).
