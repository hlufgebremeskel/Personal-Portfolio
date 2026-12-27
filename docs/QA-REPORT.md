# QA Report (Phase 6)

Date: 2026-12-27

## Summary

Phase 6 added Vitest unit tests, Playwright end-to-end and responsive tests, `@axe-core/playwright` accessibility checks in both themes, Lighthouse CI configuration, and measurable performance and accessibility fixes.

## 1. Unit tests (Vitest)

Command: `pnpm test` (`vitest run`)

- `tests/unit/utils.test.ts` (5 tests) — `isTodo`, `isPresent`, `resolveOptional`, `resolveOrFallback`, `filterPresent`, `cn`
- `tests/unit/data-validators.test.ts` (3 tests) — live `/data` validation, formatted Zod error paths and `.strict()` privacy enforcement, duplicate/invalid project slug rejection
- `tests/unit/format.test.ts` (5 tests) — `isValidSlug`, `formatDateRange`, `parseStartTimestamp`, `getOrderedProjects`, `getAdjacentProjects` (private project excluded), `resolveProject`
- `tests/unit/contact.test.ts` (3 tests) — `contactFieldsSchema` and `contactSubmissionSchema` bounds and timestamp validation
- `tests/unit/github.test.ts` (3 tests) — live GitHub filtering (excludes private repos, forks, and `fremnatos-*`), top-5 recency sort, HTTP error fallback, and network error fallback

Result: **5 test files passed, 19/19 tests passed**.

Note: Extracted shared `isValidSlug`, `formatDateRange`, and `parseStartTimestamp` helpers into `lib/format.ts` and reused them in `lib/mdx.ts`, `components/path/the-path.tsx`, and `app/resume/page.tsx`.

## 2. Playwright E2E, axe-core, keyboard, and responsive tests

Command locally: `PW_USE_SYSTEM_CHROME=1 pnpm exec playwright test --project=chromium`

Result (14 tests against local Google Chrome): **14/14 passed** after fixing the issues listed below.

- Home page renders hero, stats, selected projects, core stack, and contact CTA; header navigation updates `aria-current="page"` on route changes; zero `TODO` text.
- Theme toggle switches between Black (`dark`) and Orange Studio (`light`) modes and persists across reload.
- Mobile menu (`390x844`) opens, strictly traps `Tab`/`Shift+Tab` focus inside the `<dialog>`, closes with `Escape`, and restores focus to the menu button.
- Project filters (`All`, `Full-stack`, `Frontend`, `Team`) work with mouse and keyboard (`ArrowRight`); all 7 public `/projects/[slug]` detail routes return `200`; private `/projects/freminatos-website` returns `404` and displays `Private project` without repository or detail links.
- Contact form validates client-side errors, shows mocked `200` success confirmation and resets fields, and displays mocked `503` error copy.
- Resume page displays `Hluf Gebremeskel Gebrekirstos`, hides `Download PDF` while `public/cv/Hluf-Gebremeskel-CV.pdf` is absent, shows `Print`, and exposes no phone number, date of birth, or `TODO`.
- Unknown route returns `404` and renders the custom Not Found page.
- `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) on `/`, `/about`, `/projects`, `/projects/blog-platform`, `/resume`, `/contact`, and `/this-route-does-not-exist`: **0 serious or critical violations** in both dark and light (Orange Studio) themes.
- Keyboard-only navigation reaches `Skip to content`, header navigation, and theme toggle.
- Responsive layout checks at `360px`, `768px`, `1024px`, and `1440px` across all 6 public routes: **0 horizontal overflow**, **0 sticky header overlap**.

Note: The current site uses a 5-page architecture with a sticky top header (not the original single-page anchor-scroll sidebar), so Playwright verifies route-based navigation highlights and sticky-header non-overlap.

## 3. Issues found and fixed during QA

1. **Orange Studio contrast (`app/globals.css`, `components/layout/site-header.tsx`, `app/page.tsx`):**
   - `rgba(255, 255, 255, 0.9)` and `0.85` on `#D44316` measured `3.96:1` and `3.70:1` (below WCAG AA `4.5:1`).
   - Darkened `--hero-bg`/`--header-bg` slightly to `#C83C12` and switched muted text to `#FFF3EC` (`4.69:1`; pure `#FFFFFF` is `5.11:1`). Removed `opacity-80` on header count superscripts.
2. **Axe `label-content-name-mismatch` (serious) on `/` and `/projects`:**
   - Decorative poster wrapper links used `aria-label` while wrapping initials inside `ProjectCover`.
   - Made duplicate poster links `aria-hidden="true"` and `tabIndex={-1}` so the visible project title link is the single accessible link per card.
3. **Modal focus trap in `<dialog>` (`components/ui/sheet.tsx`):**
   - Pressing `Tab` past the last element inside native `<dialog>` momentarily moved `document.activeElement` outside the dialog in Chrome.
   - Added explicit `Tab`/`Shift+Tab` cycling across visible focusable descendants inside `Sheet`.
4. **Missing `/favicon.ico` console error (`app/icon.svg`):**
   - Added `app/icon.svg` (`HG` monogram on `#C83C12`), raising Lighthouse Best Practices from `93` to `96`.
5. **Global JS bundle overhead (`components/layout/site-header.tsx`, `components/layout/crosshair-grid.tsx`, `app/page.tsx`, `components/projects/projects-browser.tsx`, `package.json`):**
   - Replaced `motion` in `SiteHeader` with a CSS `scale-x` active underline, cutting **`100.1 KiB`** of raw JS on `/` (`815.9` → `715.8 KiB`) and `/contact` (`809.0` → `708.9 KiB`).
   - Replaced inline `<svg><pattern>` in `CrosshairGrid` with GPU-friendly CSS `linear-gradient` lines.
   - Disabled eager `<Link>` prefetching (`prefetch={false}`) on `/` and `/projects` to avoid downloading unused `motion`/`zod` chunks during initial mobile load.
   - Added modern `browserslist` targets in `package.json`.

## 4. Lighthouse (mobile) results

Measured locally against `next start` using `pnpm dlx lighthouse@12` (`--only-categories=performance,accessibility,best-practices,seo`) on system Chrome:

| Route       | Metric            | Before   | Final    | Target    |
| ----------- | ----------------- | -------- | -------- | --------- |
| `/`         | Performance       | `92`     | `94`     | `>= 95`   |
| `/`         | Accessibility     | `100`    | `100`    | `>= 95`   |
| `/`         | Best Practices    | `93`     | `96`     | `>= 95`   |
| `/`         | SEO               | `100`    | `100`    | `>= 95`   |
| `/`         | LCP               | `3.1 s`  | `3.0 s`  | `< 2.5 s` |
| `/`         | CLS               | `0`      | `0`      | `< 0.1`   |
| `/`         | TBT               | `140 ms` | `120 ms` | —         |
| `/`         | Unused JS savings | `59 KiB` | `50 KiB` | —         |
| `/projects` | Performance       | `93`     | `93`     | `>= 95`   |
| `/projects` | Accessibility     | `100`    | `100`    | `>= 95`   |
| `/projects` | Best Practices    | `93`     | `96`     | `>= 95`   |
| `/projects` | SEO               | `100`    | `100`    | `>= 95`   |
| `/projects` | LCP               | `2.9 s`  | `3.1 s`  | `< 2.5 s` |
| `/projects` | CLS               | `0`      | `0`      | `< 0.1`   |
| `/projects` | TBT               | `160 ms` | `110 ms` | —         |
| `/projects` | Unused JS savings | `57 KiB` | `50 KiB` | —         |

Also tested `experimental.inlineCss: true` and `display: "optional"` fonts; both produced worse or unchanged LCP/TBT locally (`87–90` Performance), so both were reverted in favour of standard external CSS and `display: "swap"` (preserving the `Syne` display font on slow first loads).

### Raw client JS payload

- `/`: `815.9 KiB` → **`715.8 KiB`** (`-100.1 KiB`)
- `/contact`: `809.0 KiB` → **`708.9 KiB`** (`-100.1 KiB`)
- `/about`: `819.7 KiB` (loads `motion` for the scroll-drawn Path)
- `/projects`: `833.0 KiB` (loads `motion` for filter transitions)

## 5. CI integration

Updated `.github/workflows/ci.yml` with three jobs:

1. `verify`: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, uploads `.next`.
2. `e2e`: installs Playwright Chromium, Firefox, and WebKit and runs `pnpm test:e2e`.
3. `lighthouse`: runs `treosh/lighthouse-ci-action@v12` using `lighthouserc.json` (`>= 0.95` mobile budgets across all four categories on `/` and `/projects`).

## 6. Known gaps / items not completed locally

- **Performance and LCP slightly shy of target locally (`94` / `93` Performance, `3.0s` / `3.1s` LCP vs `95+` / `< 2.5s`):** Remaining LCP delay on simulated Slow 4G mobile comes from Next.js `react-dom` hydration (`~430 ms` on 4x CPU throttle), external stylesheet round-trip (`100–250 ms`), and `~90 KiB` total Google Fonts (`Syne`, `Instrument Sans`, `Geist Mono`) with `display: "swap"`. Re-measure on the deployed Vercel URL (edge CDN, Brotli, HTTP/2–3) once live; `lighthouserc.json` intentionally retains the `0.95` error threshold.
- **CSP Inspector notice (`96` Best Practices instead of `100`):** Chrome DevTools logs an informational issue for `'unsafe-inline'` in `script-src`, which is kept for Next.js static prerendering and `next-themes`'s inline anti-flash script. Eliminating it requires per-request nonces in dynamic middleware.
- **Firefox and WebKit E2E not executed locally:** Downloading Playwright's bundled browser binaries stalled on this network connection, so local runs executed against installed Google Chrome (`PW_USE_SYSTEM_CHROME=1`). All three browsers are configured in `playwright.config.ts` and `.github/workflows/ci.yml`.
- **Windows Playwright `webServer` teardown:** On Windows inside this environment, Playwright passed all 14 tests but occasionally waited on `next start`'s child process handle after completion; Linux CI terminates it cleanly.
- **Remaining content TODOs:** Listed in `docs/TODO-CONTENT.md` (including `public/cv/Hluf-Gebremeskel-CV.pdf`, `linkedin`, `public/images/hluf.jpg`, and case-study copy).
