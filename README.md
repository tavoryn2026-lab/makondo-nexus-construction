# Makondo Nexus website (redesign)

Redesign of the website of **Makondo Nexus (Pty) Ltd**, a South African
business offering construction tender pricing, BOQ reviews and business
records support. The current live site is
[makondonexus.co.za](https://makondonexus.co.za/).

> This is a **redesign preview**. Every business fact on it comes from the
> company's own live website and is recorded in `src/content/facts.ts`.
> Nothing else may be stated about the company without the owner's
> confirmation. It uses no stock or invented photography: the home hero is a
> coded illustration and the About page a typographic profile card, until the
> company supplies real photos with permission to use them. The site stays out of search engines until the owner approves a
> launch.

## Stack

- [Next.js 16.5](https://nextjs.org) (App Router, React Server Components, TypeScript strict)
- [Tailwind CSS 4.3.5](https://tailwindcss.com) with design tokens in `src/app/globals.css`
- `next/font` (Archivo, Inter, IBM Plex Mono), `next/image`, `lucide-react`
- Zod for the contact page's message helper (browser-only: the site sends and stores nothing)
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
| `pnpm test:unit`                    | Fast unit tests for validation and configuration (no browser or server needed)                                                    |
| `pnpm check`                        | Lint, type check, format check, unit tests and build                                                                              |

## Configuration and safeguards

- **Facts.** `src/content/facts.ts` holds every fact the site states about
  the company, as published on makondonexus.co.za. Content tests check that
  fees, contact details and amounts match it and that no invented claims
  (awards, testimonials, statistics) appear.
- **Indexing.** The site is a preview and stays out of search engines, so it
  cannot compete with the live site:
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
public/images       Photographs (none yet), see CREDITS.md
src/app             Routes, layout, metadata files, global styles and tokens
src/components      brand, layout (header, menu, footer), ui (buttons, sections...),
                    sections (heroes, grids, CTA band), process, services,
                    contact, forms (message helper) and seo (JSON-LD)
src/content         Verified facts, all site copy and the image registry
src/config/brand.ts Logo mode and brand asset paths
src/lib             Formatting (ZAR, dates), SEO helpers, form validation, utilities
src/types           Content model
tests/e2e           Playwright browser tests
tests/unit          Unit tests (Playwright runner, no browser)
docs                Brand asset guide and enquiry form notes
```

## Pages

| Route               | Content                                                                    |
| ------------------- | -------------------------------------------------------------------------- |
| `/`                 | Positioning, services, tender tiers, process, business records, director   |
| `/tender-pricing`   | Three published tiers with fees and limits, what to send, BOQ example, FAQ |
| `/business-records` | Records setup scope, what is needed, delivery, exclusions                  |
| `/about`            | Director profile, company information, way of working                      |
| `/contact`          | WhatsApp, phone, email, what to send and not send, message helper          |
| `/career-support`   | Preview of a proposed service; not open for orders (noindex)               |
| `/privacy`          | Privacy notice for this site                                               |

The live site's addresses (`/about.html`, `/business-support` and so on)
redirect permanently to the new routes.

The contact page's message helper is validated in the browser only. It
writes a first message that the visitor sends themselves from WhatsApp or
their email app; the site has no server action or API route, makes no
network request and stores nothing. See
[docs/ENQUIRY-FORM.md](docs/ENQUIRY-FORM.md).

`/styleguide` shows the logo, colour and type tokens and every UI component. It is excluded from search engines and the sitemap.

## Brand assets

See [docs/BRAND-ASSETS.md](docs/BRAND-ASSETS.md) for how to swap in the real
logo, colours and photographs once the company supplies them.
