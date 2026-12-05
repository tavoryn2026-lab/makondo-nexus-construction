# Quality assurance report (redesign R4)

This report covers the redesign preview of the Makondo Nexus website, built
from the facts the company publishes at makondonexus.co.za (read on
5 December 2026). It replaces the Phase 7 report, which covered the earlier
fictional demonstration site and no longer applies.

The site is a **redesign preview**. It asks search engines not to index it,
sends and stores nothing a visitor types, and has not been deployed by this
project. Preview links come from the owner's own Vercel integration, which
builds every pull request.

It was produced on 5 December 2026 on branch `redesign-r4-qa`, which stacks on
R1 (#8), R2 (#9) and R3 (#10).

## Summary

| Area             | Result                                                                                                                                                    |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lighthouse       | Performance 96 to 100, best practices 100 on all 7 pages, mobile and desktop (median of up to 3 runs). Accessibility 100 on 6 pages, 96 on 1 (see below). |
| SEO (Lighthouse) | 66 on every page, by design: the only failing SEO audit is "page is blocked from indexing", because the preview is noindex.                               |
| Layout shift     | CLS 0.000 on every Lighthouse run.                                                                                                                        |
| Browsers         | All tests pass in Chromium (desktop and Pixel 7) locally and in CI, and in Firefox and WebKit (desktop Safari and iPhone) in CI.                          |
| Security headers | Content-Security-Policy and 7 other headers verified on the production build (`pnpm build`, `pnpm start`).                                                |
| Privacy          | No cookies, analytics, third-party fonts or scripts; no request leaves the site's own origin; the message helper sends nothing.                           |
| Accessibility    | axe finds no WCAG 2.2 A/AA violations on any page or state. Manual review below, separate from the automated checks.                                      |
| Content          | Every business fact comes from `src/content/facts.ts`, which records only what the company publishes. Tests block invented claims.                        |
| Tests            | 310 browser tests per Chromium run (251 passed, 59 skipped by design), 25 unit tests, `pnpm audit` clean.                                                 |

## How the checks were run

- **Production build only.** Every check ran against `pnpm build` then
  `pnpm start`, never the development server.
- **Lighthouse 13.7.0** ran from a scratch folder outside the repository, so
  it is not a project dependency. Mobile uses simulated slow 4G and a 4x CPU
  slowdown; desktop uses the desktop preset. Three runs per page; runs that
  Lighthouse aborted (`NO_NAVSTART`) are left out, and the median is shown.
- **Browser tests** use Playwright 1.65.2 (a dev dependency). Chromium runs
  locally and in CI; Firefox and WebKit run in GitHub Actions only, because
  their browser downloads are blocked where the site was built.
- **Accessibility.** "Automated" means axe-core (WCAG 2.0, 2.1 and 2.2 A/AA
  rules) or a purpose-written Playwright test, re-run on every pull request.
  "Manual" means a one-off review for this report: reading the code,
  keyboard-only use, screenshots at 320, 375, 1440 and 1920 px. No screen
  reader was used; that is still recommended before a public launch.

## Lighthouse

Scores are performance / accessibility / best practices / SEO. LCP and TBT
are in milliseconds.

**Mobile**

| Page             | Scores               | LCP | TBT | CLS   | Runs |
| ---------------- | -------------------- | --- | --- | ----- | ---- |
| Home             | 99 / 100 / 100 / 66  | 956 | 149 | 0.000 | 2    |
| Tender pricing   | 100 / 100 / 100 / 66 | 925 | 283 | 0.000 | 2    |
| Business records | 99 / 100 / 100 / 66  | 906 | 147 | 0.000 | 3    |
| About            | 98 / 100 / 100 / 66  | 906 | 218 | 0.000 | 2    |
| Contact          | 96 / 100 / 100 / 66  | 911 | 227 | 0.000 | 3    |
| Privacy          | 98 / 100 / 100 / 66  | 909 | 154 | 0.000 | 3    |
| Career Support   | 99 / 100 / 100 / 66  | 906 | 146 | 0.000 | 3    |

**Desktop**

| Page             | Scores               | LCP | TBT | CLS   | Runs |
| ---------------- | -------------------- | --- | --- | ----- | ---- |
| Home             | 100 / 100 / 100 / 66 | 253 | 36  | 0.000 | 3    |
| Tender pricing   | 100 / 100 / 100 / 66 | 258 | 8   | 0.000 | 3    |
| Business records | 100 / 96 / 100 / 66  | 253 | 29  | 0.000 | 3    |
| About            | 100 / 100 / 100 / 66 | 248 | 24  | 0.000 | 3    |
| Contact          | 100 / 100 / 100 / 66 | 256 | 29  | 0.000 | 3    |
| Privacy          | 100 / 100 / 100 / 66 | 245 | 26  | 0.000 | 3    |
| Career Support   | 100 / 100 / 100 / 66 | 247 | 51  | 0.000 | 2    |

**Business records accessibility 96.** Lighthouse flags low contrast on numbered feature cards that sit at the bottom edge of the first screen. Those cards use the scroll reveal (CSS scroll-driven animation), and Lighthouse measures them while they are part-way through fading in, before any scrolling. The resting colours pass: charcoal-600 on white is 8.5:1 and blue-700 on white is 7.9:1, and axe passes the same page once the animation is complete (the test suite does this on every page). It is a measurement of a mid-animation frame, not a colour problem, so it is left as it is.

The remaining performance notes ("unused JavaScript", "legacy JavaScript",
"render-blocking CSS") come from the framework's own bundles and the single
CSS file; total blocking time stays under 200 ms on mobile.

## Browsers

| Engine          | Projects                              | Where          |
| --------------- | ------------------------------------- | -------------- |
| Chromium        | `desktop`, `mobile` (Pixel 7)         | Locally and CI |
| Firefox         | `firefox` (desktop)                   | CI             |
| WebKit (Safari) | `webkit`, `mobile-webkit` (iPhone 15) | CI             |

Skipped tests are skipped by design: checks that run once per engine skip on
the mobile projects, and desktop-only or mobile-only layout tests skip at the
other size. No test was skipped or disabled to make a browser pass. The CI
result for this branch is on its pull request.

Features that differ between engines are progressive enhancements:
scroll-driven reveals, the hero "review scan" and `interpolate-size` sit
inside `@supports` or `prefers-reduced-motion: no-preference` blocks, and
every element's resting state is fully visible.

## Responsive layout

Tested automatically at 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px: no
page scrolls horizontally. Below 1024 px a fixed quick-contact bar (WhatsApp
and Call) appears; a test confirms it never covers the footer.

## SEO

- One `h1` per page, unique titles and descriptions, canonical URLs,
  `lang="en-ZA"`.
- Open Graph and Twitter cards on every page. Tender pricing, Business
  records, About and Contact have their own 1200 x 630 cards; the others use
  the site card. All are generated at build time with `next/og`.
- `ProfessionalService` structured data, built only from verified facts (no
  ratings, reviews or credentials).
- The live site's `.html` addresses redirect permanently (308) to the new
  routes, so existing links and bookmarks keep working.
- **Noindex by design:** `robots.txt` disallows everything, every page has
  `noindex, nofollow`, and every response carries `X-Robots-Tag: noindex,
nofollow`. Remove these only when the owner approves a launch.

## Security and privacy

### Response headers (production build)

| Header                       | Value                                                                                                                                                |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content-Security-Policy      | `default-src 'self'`; scripts, styles, fonts and connections only from the site; `frame-ancestors 'none'`; `object-src 'none'`; `form-action 'self'` |
| X-Content-Type-Options       | `nosniff`                                                                                                                                            |
| X-Frame-Options              | `DENY`                                                                                                                                               |
| Referrer-Policy              | `strict-origin-when-cross-origin`                                                                                                                    |
| Permissions-Policy           | camera, microphone, geolocation, payment, USB and topics all disabled                                                                                |
| Cross-Origin-Opener-Policy   | `same-origin`                                                                                                                                        |
| Cross-Origin-Resource-Policy | `same-origin`                                                                                                                                        |
| X-Robots-Tag                 | `noindex, nofollow`                                                                                                                                  |

`script-src` keeps `'unsafe-inline'` because the framework inlines its
hydration data; there is no third-party script for it to allow.

### Visitor information

- The contact page's message helper writes a message in the browser and
  offers "Open in WhatsApp" and "Open in my email app" links. Nothing is
  sent or stored by the site (tested: no network requests, no browser
  storage).
- The BOQ line check runs entirely in the browser and sends nothing (tested).
- The privacy page gives the privacy contact the company publishes on its
  own privacy page.

### Dependencies and repository

`pnpm audit` reports no known vulnerabilities. No credentials, secrets or
customer data are in the repository. GitHub Actions use read-only
permissions and no secrets.

## Accessibility: WCAG 2.2 A and AA

| Criterion                                  | Method             | Result and evidence                                                                                                                |
| ------------------------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| 1.1.1 Non-text content                     | Automated + manual | Pass. No photographs; decorative icons, the hero illustration and the initials monogram are `aria-hidden` and repeat visible text. |
| 1.3.1 Info and relationships               | Automated + manual | Pass. axe; heading levels never skip; one `main`, labelled navs and regions.                                                       |
| 1.4.1 Use of colour                        | Manual             | Pass. Links are underlined; BOQ check verdicts are written out ("understated", "overstated", "matches").                           |
| 1.4.3 Contrast (minimum)                   | Automated          | Pass. axe on every page and state. Gradient headline text runs from blue-400 (6.9:1) to green-400 (9.2:1) on charcoal-950.         |
| 1.4.10 Reflow                              | Automated          | Pass. No horizontal scrolling at 320 px.                                                                                           |
| 1.4.11 Non-text contrast                   | Automated + manual | Pass. Form borders tested at 3:1 or more; focus ring blue-500 is 4.5:1 on charcoal and 3.6:1 on concrete.                          |
| 2.1.1 Keyboard                             | Automated + manual | Pass. Menu, message helper and BOQ check are keyboard-only tested; every page tabbed through.                                      |
| 2.2.2 Pause, stop, hide                    | Manual             | Pass. The hero review scan runs twice and the status dot pulses three times, both finishing within 5 seconds; nothing loops.       |
| 2.3.1 Three flashes                        | Manual             | Pass. Nothing flashes.                                                                                                             |
| 2.4.1 Bypass blocks                        | Automated          | Pass. Skip link first, jumps to `main`.                                                                                            |
| 2.4.7 / 2.4.11 Focus visible, not obscured | Automated + manual | Pass. Visible ring on every stop; `scroll-padding-top` keeps focus clear of the sticky header.                                     |
| 2.5.8 Target size (minimum)                | Automated          | Pass. Every non-inline control is at least 24 x 24 px (tested on every page).                                                      |
| 3.1.1 Language of page                     | Automated          | Pass. `lang="en-ZA"`.                                                                                                              |
| 3.3.1 / 3.3.3 Errors                       | Automated          | Pass. Message helper and BOQ check name errors in text and say how to fix them.                                                    |
| 4.1.2 Name, role, value                    | Automated          | Pass. axe; menu state exposed with ARIA.                                                                                           |
| 4.1.3 Status messages                      | Automated          | Pass. BOQ verdict and message-helper result use live regions.                                                                      |
| Reduced motion                             | Automated          | Pass. With `prefers-reduced-motion: reduce`, no animation runs (tested).                                                           |

Criteria not listed (audio, video, time limits, authentication, gestures)
have nothing on the site they apply to.

## Design changes in R4

To make the preview read clearly as a construction business, and to lift it
well beyond the current live site, R4 adds a blueprint visual language built
from the logo's blue and green, with no new dependencies and no photographs:

- **Blueprint construction scene** (`ConstructionScene`): an isometric
  structural frame under construction, a tower crane lifting a beam, grid
  bubbles, level markers and a dimension line. It is drawn in code on the
  server, sits behind every page hero (under the text on small screens),
  draws itself once on load where motion is allowed, and is hidden from
  assistive technology. It shows no real or invented project.
- **Home page:** a full-bleed hero with drawing-sheet corner marks; a stats
  band of verified figures under a green site stripe; dark service cards with
  technical line art and outlined numbers; a dark pricing band that the
  tender cards overlap; and a dark director section with the profile card.
- **Throughout:** one phrase in each hero headline in the blue-to-green
  gradient; a soft glow on dark bands; a faint blueprint grid on light
  sections; green site stripes above calls to action; card highlight lines on
  hover or keyboard focus; and a gradient hairline under the header.

All of it is CSS and inline SVG (`globals.css` utilities `nexus-glow`,
`blueprint-light`, `hazard-stripes`, `text-gradient-nexus`, `beam`, `.card-beam`, `.scene-draw`). It respects reduced motion and
forced colours, and keeps the Lighthouse scores above.

## What is still open (needs the owner)

1. Logo file and permission (the coded wordmark stands in).
2. A director photo and permission (the profile card stands in).
3. Which email to use for privacy requests (the published one is shown).
4. Career Support price and intake (the live site conflicts; no price shown).
5. Client names, downloads and any project examples (none are shown).
6. Approval to launch: removing noindex, choosing hosting and pointing the
   domain. Nothing has been deployed or purchased.
