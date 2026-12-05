# Makondo Nexus Construction

Premium, modern and responsive corporate website for Makondo Nexus Construction,
a **fictional** South African construction company. Built to showcase
construction services, engineering capabilities, project portfolios and
professional company information.

> All company information, projects and contact details on this site are
> fictional demonstration content.

## Stack

- [Next.js 16.5](https://nextjs.org) (App Router, React Server Components, TypeScript strict)
- [Tailwind CSS 4.3.5](https://tailwindcss.com) with design tokens in `src/app/globals.css`
- `next/font` (Archivo, Inter, IBM Plex Mono), `next/image`, `lucide-react`
- Zod for form validation (browser-only in this demo: the enquiry form sends and stores nothing)
- ESLint, Prettier, Playwright with axe-core accessibility checks

No database, CMS, analytics or hosting is configured.

## Getting started

Requires Node.js 22.12 or later (24 LTS recommended, see `.nvmrc`) and pnpm 10.

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

## Scripts

| Command                             | What it does                                                                                                                      |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`                          | Development server                                                                                                                |
| `pnpm build` / `pnpm start`         | Production build and server                                                                                                       |
| `pnpm lint`                         | ESLint                                                                                                                            |
| `pnpm typecheck`                    | TypeScript check                                                                                                                  |
| `pnpm format` / `pnpm format:check` | Prettier                                                                                                                          |
| `pnpm test:e2e`                     | Playwright browser tests in Chromium (run `pnpm build` first; install browsers once with `pnpm exec playwright install chromium`) |
| `pnpm test:unit`                    | Fast unit tests for form validation (no browser or server needed)                                                                 |
| `pnpm check`                        | Lint, type check, format check, unit tests and build                                                                              |

## Configuration and safeguards

- **Indexing.** The site is a demonstration and stays out of search engines:
  `SITE_NO_INDEX` in `src/config/indexing.ts` drives the robots meta tag,
  `robots.txt` and the `X-Robots-Tag` header. A unit test fails if it is
  turned off.
- **`NEXT_PUBLIC_SITE_URL`** (optional) is the public address used for
  canonical links, the sitemap and share tags. Without it the site uses
  `http://localhost:3000`, which is only allowed while the site is noindex:
  an indexable production build without an https address stops with an error.
- **Security headers** (Content-Security-Policy and others) are defined in
  `src/config/security-headers.ts` and applied in `next.config.ts`.
- **Other browsers.** `E2E_BROWSERS=chromium,firefox,webkit pnpm test:e2e`
  runs the suite in more engines (install them first with
  `pnpm exec playwright install firefox webkit`). CI runs each engine on every
  pull request (`.github/workflows/ci.yml`).
- **Quality report.** [docs/QA-REPORT.md](docs/QA-REPORT.md) records the
  Phase 7 audit: Lighthouse, browsers, accessibility, security and privacy.

## Project structure

```
public/brand        Logo files (placeholders until real assets arrive)
public/images       Images (generated placeholders for now), see CREDITS.md
scripts/placeholders  Generator for the placeholder images
src/app             Routes, layout, metadata files, global styles and tokens
src/components      brand, layout (header, menu, footer), ui (buttons, sections...),
                    sections (heroes, grids, CTA band), projects, process, services,
                    contact, forms (demo enquiry form) and seo (JSON-LD)
src/content         All site copy, the six fictional projects and the image registry
src/config/brand.ts Logo mode and brand asset paths
src/lib             Formatting (ZAR, dates), SEO helpers, form validation, utilities
src/proxy.ts        Returns a real 404 status for unknown project URLs
src/types           Content model
tests/e2e           Playwright browser tests
tests/unit          Unit tests (Playwright runner, no browser)
docs                Brand asset guide and enquiry form notes
```

## Pages

| Route              | Content                                                                                  |
| ------------------ | ---------------------------------------------------------------------------------------- |
| `/`                | Hero, introduction, audiences, services, featured projects, process                      |
| `/about`           | Overview, mission and vision, values, safety and quality, service areas                  |
| `/services`        | Six services in detail (anchors such as `/services#renovations-and-extensions`) and FAQs |
| `/projects`        | Six fictional projects with a sector filter                                              |
| `/projects/[slug]` | Fictional case study: brief, approach, facts in rand, gallery                            |
| `/process`         | Eight project stages and communication commitments                                       |
| `/contact`         | Demonstration enquiry form and placeholder contact details                               |

The enquiry form is validated in the browser only. It has no server action or
API route, makes no network request, and stores nothing; `method="dialog"`
means a submit goes nowhere even without JavaScript. See
[docs/ENQUIRY-FORM.md](docs/ENQUIRY-FORM.md) for the data flow, validation rules
and what a real integration would need.

`/styleguide` shows the logo, colour and type tokens and every UI component. It is excluded from search engines and the sitemap.

## Brand assets

See [docs/BRAND-ASSETS.md](docs/BRAND-ASSETS.md) for how to swap in a real logo,
colours and photographs.
