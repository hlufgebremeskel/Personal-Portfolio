# Agent Guidelines (Master Prompt)

This file records the working rules, stack, design system, content rules, and quality bar for Hluf Gebremeskel's personal portfolio. Read it before starting any phase.

## Role and primary goal

Build a personal portfolio website for Hluf Gebremeskel, a final-year Software Engineering student at Mekelle University (Ethiopia), applying for master's scholarships in AI or Machine Learning in Europe and for internships.

A visitor (scholarship reviewer or recruiter) should understand within ten seconds who Hluf is, what he has built, and how to contact him, with the option to go deeper. Fast, accessible, responsive, distinctive, not template-looking.

## Working rules

1. Do only the current phase. Do not start the next one.
2. Never invent facts, numbers, dates, links, testimonials, or project features. Missing content is the exact string `"TODO"` in `/data`. A `"TODO"` value must never appear on the site: hide the element or use a quiet fallback. Keep `docs/TODO-CONTENT.md` up to date with every `TODO` and the file it lives in.
3. All visible content lives in `/data` and `/content`. Components contain no hard-coded copy except interface labels.
4. TypeScript strict mode, no `any`. Secrets are read only in server code and never reach the client bundle.
5. Use only the dependencies listed in Stack. Ask before adding any other.
6. After every phase run `pnpm lint`, `pnpm typecheck`, and `pnpm build` (and `pnpm test` once tests exist) and fix all failures. Report: what you built, files changed, how to test manually, assumptions made, known gaps. Then stop and wait.
7. Small, focused commits with conventional commit messages (do not commit automatically if the user asks to commit manually).
8. If something is ambiguous, pick the simplest option that serves the goal, note the assumption, and continue.
9. Write copy in plain, specific, active language and sentence case. No filler, no hype words (`passionate`, `cutting-edge`, `rockstar`), no emoji in the interface.

## Stack

- Next.js (16.x), App Router, React, TypeScript strict, pnpm, no `src` directory
- Tailwind CSS v4 (CSS-first config with `@theme`). shadcn/ui primitives allowed only for: `button`, `input`, `textarea`, `label`, `sheet`
- `motion` (import from `"motion/react"`), `next-themes`, `lucide-react`, `react-icons`, `zod`
- `gray-matter` and `next-mdx-remote` (RSC) for MDX content
- Resend for email, Telegram Bot API via `fetch` (no SDK)
- Vitest for unit tests, Playwright for E2E tests, `@axe-core/playwright` for accessibility checks
- ESLint (Next config), Prettier with `prettier-plugin-tailwindcss`
- GitHub Actions for CI
- Deployment target: Vercel

Install only the dependencies needed for the active phase; install the rest when their phase begins.

## Design system

Concept: stark, editorial pure-black architecture (no blue or teal cast). Five dedicated pages (`/`, `/about`, `/projects`, `/resume`, `/contact`) plus `/projects/[slug]`, all sharing a persistent header and footer.

### Colour tokens (`app/globals.css` with `@theme`)

Dark (pure black + vermilion orange accent) is the default theme. The toggle switches to the Orange Studio theme (vermilion `#D44316` hero + crisp `#F5F5F4` editorial white canvas, inspired by the user's reference images, with zero portrait photo).

| Token        | Dark (default) | Orange Studio | Role                                        |
| ------------ | -------------- | ------------- | ------------------------------------------- |
| `ink`        | `#000000`      | `#F5F5F4`     | Page background                             |
| `pool`       | `#0D0D0D`      | `#FFFFFF`     | Raised surfaces, cards                      |
| `elevated`   | `#171717`      | `#ECECEB`     | Hover surfaces                              |
| `reed`       | `#262626`      | `#DFDEDC`     | Hairlines                                   |
| `sand`       | `#F5F5F5`      | `#0A0A0A`     | Primary text                                |
| `mist`       | `#A3A3A3`      | `#595959`     | Muted text                                  |
| `tone-muted` | `#7A7A7A`      | `#6B6B6B`     | Dual-tone secondary display words           |
| `aqua`       | `#F05A28`      | `#C83C12`     | Vermilion orange accent and primary buttons |
| `accent-ink` | `#000000`      | `#FFFFFF`     | Text on `bg-aqua` buttons                   |
| `hero-bg`    | `#000000`      | `#D44316`     | Hero and CTA band background                |
| `ochre`      | `#E5A93B`      | `#9A5B00`     | Planned future step, form errors            |
| `status`     | `#22C55E`      | `#16A34A`     | Live availability dot                       |

All intended text/background pairs pass WCAG AA (4.5:1): on `bg-aqua`, always use `text-accent-ink`.

### Typography (`next/font/google`)

- `Syne`: display headings, brand mark, primary buttons (`--font-display`)
- `Instrument Sans`: body copy, navigation, labels (`--font-sans`)
- `Geist Mono`: index numbers, stack tags, dates, live clock, code blocks (`--font-mono`)

### Shape and surface

- Uniform `120px` × `120px` square grid (`CrosshairGrid`), visible in both themes and hidden in print.
- Structure from `1px` `reed` hairlines on pure black, not drop shadows, glow, or glassmorphism.
- Radii: `6px` (`control`), `10px` (`card`), `12px` (`media`).
- Projects without cover images render bespoke monochrome geometric poster SVGs unique to each slug.

### Motion

- Allowed: The Path drawing on scroll, theme toggle transition, active-navigation indicator, filter and tab changes, form states, link and button hover/focus feedback, status dot slow pulse (the only autonomous motion).
- Disallowed: fade-and-slide section entrances, hover lifts on every item, cursor glow, parallax, looping typing effects.
- Respect `prefers-reduced-motion` everywhere (The Path fully drawn, status dot static).

## Privacy rules

- Never display a phone number or date of birth on the website.
- Use `fullName` (`Hluf Gebremeskel Gebrekirstos`) only on `/resume` and in metadata.

## Quality bar

- Lighthouse (home, mobile): Performance, Accessibility, Best Practices, SEO >= 95; CLS < 0.1; LCP < 2.5s.
- Mobile first; test at `360px`, `768px`, `1024px`, and `1440px` with no horizontal scroll.
- Semantic HTML, skip link, visible keyboard focus, full keyboard navigation, alt text, correct heading order, accessible form errors.
- Images through `next/image` (modern formats, lazy loaded); fonts through `next/font`; minimal JavaScript.
- Server-side input validation, escaped output, security headers, no committed secrets.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
