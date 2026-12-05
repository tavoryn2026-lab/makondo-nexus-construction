# Quality assurance report (Phase 7)

Makondo Nexus Construction is a **fictional company**. This website is a
demonstration: it is not deployed, it asks search engines not to index it,
and its enquiry form sends and stores nothing.

This report records the Phase 7 audit of the site: what was checked, how, the
evidence, every issue found and what was done about it. It was produced on
5 December 2026 from branch `phase-7-qa-production-readiness`, based on `main`
at `c681676` (after Phase 6).

## Summary

| Area             | Result                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Lighthouse       | Performance 99 to 100, accessibility 100, best practices 100 on all 7 page types, mobile and desktop (median of 3 runs).             |
| SEO (Lighthouse) | 66 to 69, by design: the only failing audit is "page is blocked from indexing", because the demonstration site is noindex.           |
| Browsers         | All tests pass in Chromium (desktop and Pixel 7), Firefox (desktop) and WebKit (desktop Safari and iPhone 15) in CI. See "Browsers". |
| Layout shift     | CLS 0.000 on every Lighthouse run and in the scroll tests on every page.                                                             |
| Security headers | Content-Security-Policy and 6 other headers verified on the production build. No framework banner.                                   |
| Privacy          | No request leaves the site's own origin; no cookies; no browser storage; the form sends nothing.                                     |
| Accessibility    | axe finds no WCAG 2.2 A/AA violations on any page or state. Manual review of all 55 WCAG 2.2 A/AA criteria below.                    |
| Issues           | 16 found (12 from the scope pre-audit, 4 during the audit). 12 fixed, 4 investigated and left as they are, with evidence.            |
| Tests            | 354 browser tests per Chromium run (92 new), 885 across the three engines, all passing; 55 unit tests (13 new).                      |

## How the checks were run

- **Build.** Every check ran against the production build (`pnpm build`,
  then `pnpm start`), never the development server.
- **Lighthouse 13.7.0** ran from a scratch folder outside the repository, so
  it is not a project dependency. Default settings: mobile uses simulated
  slow 4G and a 4x CPU slowdown; desktop uses the desktop preset. Three runs
  per page, median reported. Image optimiser caches were warmed first, as a
  real host would have them.
- **Browser tests** use Playwright 1.65.2, already a dev dependency.
  Chromium runs locally; Firefox and WebKit run in GitHub Actions because
  their browser downloads are blocked in the environment used to build the
  site.
- **Accessibility.** "Automated" means axe-core (`@axe-core/playwright`,
  WCAG 2.0, 2.1 and 2.2 A/AA rules) or a purpose-written Playwright test.
  "Manual" means a person-style review: reading the code, keyboard-only use
  of every page, screenshots of focus states, and scripted measurements (for
  example tabbing through every page and recording where focus lands). No
  screen reader (NVDA, JAWS, VoiceOver, TalkBack) was used; that remains a
  recommended check before any real launch.

## Lighthouse

Scores are performance / accessibility / best practices / SEO. LCP and TBT
are in milliseconds. "Before" is `main` at `c681676`; "after" is this branch as first
committed (`b4dfcb1`). The later code changes (hand-written number
formatting and the lightbox click area, issues 15 and 16) change a few lines
of client code and were not re-measured.

**Mobile**

| Page                      | Before: scores       | Before: LCP | Before: TBT | After: scores        | After: LCP | After: TBT | Runs (before, after) |
| ------------------------- | -------------------- | ----------- | ----------- | -------------------- | ---------- | ---------- | -------------------- |
| Home                      | 100 / 100 / 100 / 69 | 908         | 71          | 100 / 100 / 100 / 69 | 919        | 66         | 3, 3                 |
| About                     | 100 / 100 / 100 / 69 | 910         | 61          | 100 / 100 / 100 / 69 | 1057       | 78         | 3, 2                 |
| Services                  | 100 / 100 / 100 / 69 | 910         | 91          | 100 / 100 / 100 / 69 | 907        | 68         | 3, 3                 |
| Projects                  | 100 / 100 / 100 / 69 | 1139        | 61          | 100 / 100 / 100 / 69 | 1133       | 83         | 3, 3                 |
| Case study (Kestrel Lane) | 99 / 100 / 100 / 69  | 907         | 119         | 100 / 100 / 100 / 69 | 943        | 68         | 3, 3                 |
| Process                   | 99 / 100 / 100 / 69  | 914         | 98          | 100 / 100 / 100 / 69 | 906        | 72         | 3, 3                 |
| Contact                   | 99 / 100 / 100 / 66  | 754         | 138         | 99 / 100 / 100 / 66  | 759        | 171        | 3, 2                 |

**Desktop**

| Page                      | Before: scores       | Before: LCP | Before: TBT | After: scores        | After: LCP | After: TBT | Runs (before, after) |
| ------------------------- | -------------------- | ----------- | ----------- | -------------------- | ---------- | ---------- | -------------------- |
| Home                      | 100 / 100 / 100 / 69 | 248         | 0           | 100 / 100 / 100 / 69 | 249        | 0          | 3, 3                 |
| About                     | 100 / 100 / 100 / 69 | 248         | 7           | 100 / 100 / 100 / 69 | 285        | 0          | 3, 3                 |
| Services                  | 100 / 100 / 100 / 69 | 292         | 0           | 100 / 100 / 100 / 69 | 287        | 0          | 3, 3                 |
| Projects                  | 100 / 100 / 100 / 69 | 290         | 0           | 100 / 100 / 100 / 69 | 287        | 0          | 3, 3                 |
| Case study (Kestrel Lane) | 100 / 100 / 100 / 69 | 287         | 0           | 100 / 100 / 100 / 69 | 288        | 0          | 3, 3                 |
| Process                   | 100 / 100 / 100 / 69 | 286         | 0           | 100 / 100 / 100 / 69 | 287        | 0          | 3, 3                 |
| Contact                   | 100 / 100 / 100 / 66 | 206         | 0           | 100 / 100 / 100 / 66 | 209        | 10         | 3, 3                 |

"Runs" counts valid runs: Lighthouse occasionally aborts a run with
`NO_NAVSTART`, and those runs are left out rather than repeated.

Reading the results:

- Every page stays at 99 or 100 for performance and 100 for accessibility
  and best practices. CLS is 0.000 in every run.
- Most differences are within run-to-run variation (a few milliseconds of
  simulated time).
- About on mobile is consistently about 150 ms slower to first paint than on
  `main` (FCP 755 to 760 ms before, 904 to 957 ms after) and now matches the
  other pages (about 905 ms). A build without `fetchPriority` showed the same
  FCP, so the hero-image change is not the cause; the cause was not isolated
  further. The page still scores 100.
- SEO is 66 to 69 only because of the deliberate noindex.

The CSS-inlining experiment for issue 7 is under "Issues".

## Browsers

| Engine          | Projects                              | Result                           |
| --------------- | ------------------------------------- | -------------------------------- |
| Chromium        | `desktop`, `mobile` (Pixel 7)         | 303 passed, 51 skipped, 0 failed |
| Firefox         | `firefox` (desktop)                   | 168 passed, 9 skipped, 0 failed  |
| WebKit (Safari) | `webkit`, `mobile-webkit` (iPhone 15) | 289 passed, 65 skipped, 0 failed |

Results are from GitHub Actions run
[47497566931](https://github.com/tavoryn2026-lab/makondo-nexus-construction/actions/runs/47497566931)
on commit `bb3804b`, the last code change on this branch. Skipped tests are
skipped by design: checks that run once per engine are skipped on the mobile
projects, layout-shift tests need Chromium's Layout Instability API, and
desktop-only or mobile-only layout tests skip at the other size.

The first CI runs found 2 real bugs (issues 15 and 16) and 3 test-tool
problems, all described under "Issues". No test was skipped or disabled to
make a browser pass.

Firefox has no mobile emulation in Playwright, so it runs at desktop size; the
responsive tests still set every width from 320 to 1920 px explicitly.

Features that differ between engines and how they were handled:

- **Scroll-driven animations** (`animation-timeline: view()`) and
  `interpolate-size` are not supported everywhere. They are inside
  `@supports` blocks, and the resting state is fully visible, so content
  shows without them. Tested in `motion.spec.ts` ("progressive enhancement").
- **View Transitions.** Filtering and case-study navigation are tested with
  the API removed ("without the View Transitions API").
- **Layout-shift measurement** uses the Layout Instability API, which only
  Chromium has. Those tests are skipped in Firefox and WebKit, and CLS is
  covered by Lighthouse and the Chromium runs.

## Responsive layout

Automated: `layout.spec.ts` loads all 9 page types (including the style guide
and the 404 page) at 320, 360, 390, 768, 1024, 1280, 1440 and 1920 px and
checks there is no horizontal scrolling and that the right navigation shows
(menu button below 1024 px, full navigation from 1024 px). `smoke.spec.ts`
checks every route at the Pixel 7 and desktop sizes.

Manual: full-page screenshots of the 7 main page types at 390, 1024 and
1440 px (21 screenshots, reduced motion so every element is in its final
state) were reviewed for overlapping elements, broken grids, clipped text and
uneven spacing. No problems were found.

## Images and loading

- Every image goes through the Next.js image optimiser and is served as WebP
  at the size the layout needs (`sizes` set on every image). The home hero is
  5 KB at 828 px and 17 KB at 1920 px.
- Hero and case-study cover images are preloaded with `fetchpriority="high"`
  and are never lazy-loaded or animated. Below-the-fold images are lazy.
- All 4 preloaded font files are used in the first screen of every page
  (Archivo, Inter, IBM Plex Mono 400 and 500), checked on 4 pages at desktop
  and Pixel 7 sizes.
- Images remain labelled placeholders (approved decision 3). Photography is
  deferred to later work.

## SEO

| Check                   | Result                                                                                                                                                                            |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Titles and descriptions | Unique per page; titles 60 characters or fewer before the site name; descriptions 50 to 160 characters (tested).                                                                  |
| Canonical URLs          | One per page, built from `NEXT_PUBLIC_SITE_URL`.                                                                                                                                  |
| Open Graph and Twitter  | Every page has title, description, URL and a generated 1200 x 630 PNG share image labelled "Fictional demonstration website" (tested).                                            |
| `sitemap.xml`           | The 6 pages and 6 case studies, every URL returns 200, the style guide is excluded (tested).                                                                                      |
| `robots.txt`            | `Disallow: /` for every crawler and no sitemap line while noindex (tested).                                                                                                       |
| Robots meta and header  | `noindex, nofollow` on every page, the 404 page and the style guide, and an `X-Robots-Tag` header on every response (tested).                                                     |
| Structured data         | Organization on the home page (description says the company is fictional; no address, phone, ratings, reviews or awards) and BreadcrumbList on case studies. Valid JSON (tested). |

## Security and privacy

### Response headers

Verified with `curl -I` and the `security headers` tests against the
production build, on HTML pages, the 404 page and the share image:

| Header                         | Value                                                                                                                                                                                                                                                                                                                  |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Content-Security-Policy`      | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self'; manifest-src 'self'; worker-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'` |
| `X-Content-Type-Options`       | `nosniff`                                                                                                                                                                                                                                                                                                              |
| `X-Frame-Options`              | `DENY`                                                                                                                                                                                                                                                                                                                 |
| `Referrer-Policy`              | `strict-origin-when-cross-origin`                                                                                                                                                                                                                                                                                      |
| `Permissions-Policy`           | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=(), interest-cohort=()`                                                                                                                                                                                                                 |
| `Cross-Origin-Opener-Policy`   | `same-origin`                                                                                                                                                                                                                                                                                                          |
| `Cross-Origin-Resource-Policy` | `same-origin`                                                                                                                                                                                                                                                                                                          |
| `X-Robots-Tag`                 | `noindex, nofollow`                                                                                                                                                                                                                                                                                                    |
| `X-Powered-By`                 | Not sent                                                                                                                                                                                                                                                                                                               |

Why the policy is static and allows inline scripts: Next.js adds small inline
scripts to every prerendered page. A nonce-based policy would force every
page to render on each request and drop prerendering (approved decision 2;
see the [Next.js CSP guide](https://nextjs.org/docs/app/guides/content-security-policy)).
The policy still blocks every other origin, plugins, framing, `<base>`
hijacking, form posts elsewhere and `eval`.

Left to the host that serves the site over HTTPS, because on plain-HTTP
localhost they would break local testing: `Strict-Transport-Security` and
`upgrade-insecure-requests`.

In the browser, the `Content-Security-Policy in the browser` tests load every
page and use every interactive feature (filter, client-side navigation,
lightbox, mobile menu, FAQ, form errors and a valid demonstration submit)
while listening for `securitypolicyviolation` events. None are reported. A
test also confirms another page cannot frame the site.

### Enquiry form

- Submitting runs validation in the browser only (`method="dialog"`, no
  action URL, no fetch). Tests record every request during a full valid
  submission and find none that carries data.
- Nothing is written to cookies, `localStorage` or `sessionStorage` (tested
  after using every page and after submitting).
- No third-party request is made by any page (tested across all 12 routes).
- Inputs have length limits matching the validation, and the service query
  parameter only accepts known values (Phase 5 tests).

### Dependencies and repository

- `pnpm audit`: no known vulnerabilities (5 December 2026).
- No new dependencies were added in Phase 7.
- A search of the git history for keys, tokens, private keys and `.env`
  files found none. The only email address in the site is the placeholder
  `hello@example.com`, and the phone number is a labelled placeholder.

### CI workflow

`.github/workflows/ci.yml` runs on pull requests and pushes to `main`:

- The token is read-only (`permissions: contents: read`), and checkout does
  not keep it (`persist-credentials: false`).
- No secrets are used, and nothing is deployed or published. Test output is
  uploaded as a 7-day workflow artifact only when a run fails.
- Third-party actions are pinned to full commit SHAs.
- Standard GitHub-hosted runners are free for public repositories.

## Accessibility: WCAG 2.2 A and AA

**Automated** checks are repeatable tests that run on every pull request.
**Manual** checks were done once for this report and are not re-run
automatically. Criteria marked "Not applicable" have nothing on the site
they apply to.

| Criterion                                 | Level | Method             | Result and evidence                                                                                                                                 |
| ----------------------------------------- | ----- | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1.1 Non-text content                    | A     | Automated + manual | Pass. axe (`image-alt`); every image's alt text reviewed in `src/content/images.ts`; decorative icons are `aria-hidden`.                            |
| 1.2.1 to 1.2.5 Audio and video            | A/AA  | Manual             | Not applicable: no audio or video.                                                                                                                  |
| 1.3.1 Info and relationships              | A     | Automated + manual | Pass. axe; headings never skip a level on any page (scripted outline); landmarks: one `main`, header, labelled navs, footer.                        |
| 1.3.2 Meaningful sequence                 | A     | Manual             | Pass. DOM order matches visual order at every width.                                                                                                |
| 1.3.3 Sensory characteristics             | A     | Manual             | Pass. No instruction relies on shape, position or sound.                                                                                            |
| 1.3.4 Orientation                         | AA    | Manual             | Pass. No orientation lock.                                                                                                                          |
| 1.3.5 Identify input purpose              | AA    | Manual             | Pass. `autocomplete` on name, email and phone.                                                                                                      |
| 1.4.1 Use of colour                       | A     | Manual             | Pass. Links are underlined; errors have text and an icon; the current page has `aria-current` and a visible marker.                                 |
| 1.4.2 Audio control                       | A     | Manual             | Not applicable: no audio.                                                                                                                           |
| 1.4.3 Contrast (minimum)                  | AA    | Automated          | Pass. axe `color-contrast` on every page and state.                                                                                                 |
| 1.4.4 Resize text                         | AA    | Automated + manual | Pass. Text in `rem`; 200% zoom equals the 640 px layout, which is tested without overflow.                                                          |
| 1.4.5 Images of text                      | AA    | Manual             | Pass. The logo is coded text; placeholder labels inside images repeat the alt text.                                                                 |
| 1.4.10 Reflow                             | AA    | Automated          | Pass. No horizontal scrolling at 320 px on any page.                                                                                                |
| 1.4.11 Non-text contrast                  | AA    | Automated + manual | **Fixed** (issue 14): form field borders were 2.1:1, now 4.5:1, with a test. Focus rings reviewed in screenshots.                                   |
| 1.4.12 Text spacing                       | AA    | Manual (scripted)  | Pass. With WCAG text-spacing overrides on every page at two sizes, no text is clipped and nothing overflows.                                        |
| 1.4.13 Content on hover or focus          | AA    | Manual             | Pass. No tooltips or hover-only content.                                                                                                            |
| 2.1.1 Keyboard                            | A     | Automated + manual | Pass. Keyboard-only tests for menu, form, lightbox, FAQ and filter; every page tabbed through.                                                      |
| 2.1.2 No keyboard trap                    | A     | Automated          | Pass. Menu and lightbox trap focus only while open and release it on Escape (tested).                                                               |
| 2.1.4 Character key shortcuts             | A     | Manual             | Pass. Arrow keys work only inside the open lightbox; no single-letter shortcuts.                                                                    |
| 2.2.1 Timing adjustable                   | A     | Manual             | Not applicable: no time limits.                                                                                                                     |
| 2.2.2 Pause, stop, hide                   | A     | Manual             | Pass. Animations last under 1 second and never loop; reduced motion turns them off (tested).                                                        |
| 2.3.1 Three flashes                       | A     | Manual             | Pass. Nothing flashes.                                                                                                                              |
| 2.4.1 Bypass blocks                       | A     | Automated          | Pass. Skip link is the first focusable element and jumps to `main` (tested).                                                                        |
| 2.4.2 Page titled                         | A     | Automated          | Pass. Unique, descriptive titles (tested).                                                                                                          |
| 2.4.3 Focus order                         | A     | Automated + manual | Pass. Form tab order tested; other pages tabbed through.                                                                                            |
| 2.4.4 Link purpose (in context)           | A     | Automated + manual | Pass. axe; project card links are named by the project title, and the repeated "View case study" label is hidden from screen readers as decoration. |
| 2.4.5 Multiple ways                       | AA    | Manual             | Pass. Header navigation, footer links, breadcrumbs and in-page links.                                                                               |
| 2.4.6 Headings and labels                 | AA    | Manual             | Pass. Headings describe their sections; every field has a visible label.                                                                            |
| 2.4.7 Focus visible                       | AA    | Manual (scripted)  | Pass. Every focus stop on 8 pages has a visible indicator (outline or ring; project cards ring the whole card, checked in screenshots).             |
| 2.4.11 Focus not obscured (minimum)       | AA    | Manual (scripted)  | Pass. No focused element is hidden under the sticky header on any page at desktop or mobile size; `scroll-padding-top` keeps targets clear.         |
| 2.5.1 Pointer gestures                    | A     | Manual             | Pass. No multi-point or path gestures.                                                                                                              |
| 2.5.2 Pointer cancellation                | A     | Manual             | Pass. Actions run on click (pointer up).                                                                                                            |
| 2.5.3 Label in name                       | A     | Automated + manual | Pass. axe; accessible names start with the visible text.                                                                                            |
| 2.5.4 Motion actuation                    | A     | Manual             | Not applicable: no device-motion features.                                                                                                          |
| 2.5.7 Dragging movements                  | AA    | Manual             | Not applicable: nothing is dragged.                                                                                                                 |
| 2.5.8 Target size (minimum)               | AA    | Automated          | **Fixed** (issue 10): radios and checkbox enlarged from 20 to 24 px; every non-inline control on 8 pages is now 24 x 24 px or larger (tested).      |
| 3.1.1 Language of page                    | A     | Automated          | Pass. `lang="en-ZA"` (tested).                                                                                                                      |
| 3.1.2 Language of parts                   | AA    | Manual             | Pass. All content is English.                                                                                                                       |
| 3.2.1 On focus                            | A     | Manual             | Pass. Focus never changes context.                                                                                                                  |
| 3.2.2 On input                            | A     | Manual             | Pass. Choosing a service or filter does not navigate; filter results are announced.                                                                 |
| 3.2.3 Consistent navigation               | AA    | Manual             | Pass. Same header and footer on every page.                                                                                                         |
| 3.2.4 Consistent identification           | AA    | Manual             | Pass. Same labels for the same functions throughout.                                                                                                |
| 3.2.6 Consistent help                     | A     | Manual             | Pass. Contact details and the contact link sit in the same place in the footer on every page.                                                       |
| 3.3.1 Error identification                | A     | Automated          | Pass. Errors named in text, linked from a summary, fields marked `aria-invalid` (tested).                                                           |
| 3.3.2 Labels or instructions              | A     | Automated + manual | Pass. Every field labelled; required fields marked; formats explained.                                                                              |
| 3.3.3 Error suggestion                    | AA    | Automated          | Pass. Messages say how to fix the error (tested).                                                                                                   |
| 3.3.4 Error prevention                    | AA    | Manual             | Not applicable: nothing is submitted, and no legal or financial commitment is made.                                                                 |
| 3.3.7 Redundant entry                     | A     | Manual             | Pass. Single-step form; nothing is asked twice.                                                                                                     |
| 3.3.8 Accessible authentication (minimum) | AA    | Manual             | Not applicable: no sign-in.                                                                                                                         |
| 4.1.2 Name, role, value                   | A     | Automated          | Pass. axe; menu, lightbox and filter states exposed with ARIA (tested).                                                                             |
| 4.1.3 Status messages                     | AA    | Automated          | Pass. Filter count, form result and lightbox position use live regions (tested).                                                                    |

4.1.1 Parsing was removed in WCAG 2.2 and is not listed.

## Issues

Severity uses the scope's scale. "Fixed" means changed in this branch and
covered by a test; "kept" means investigated and deliberately left, with the
evidence.

| #   | Severity | Area          | Finding and evidence                                                                                                                                                                                                                                                                                                                                                                               | Outcome                                                                                                                                                                                                                                                                                                                     |
| --- | -------- | ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Medium   | Security      | No security headers were sent (`curl -I` on `main`).                                                                                                                                                                                                                                                                                                                                               | **Fixed.** Headers above, set in `src/config/security-headers.ts`. Tests: `qa.spec.ts` "security headers", unit `site-config.spec.ts`.                                                                                                                                                                                      |
| 2   | Medium   | SEO           | Twitter card set to `summary_large_image` but no share image on any page.                                                                                                                                                                                                                                                                                                                          | **Fixed.** `src/app/opengraph-image.tsx` (built-in `next/og`), labelled fictional, used for Open Graph and Twitter. Test: "share images".                                                                                                                                                                                   |
| 3   | Medium   | SEO           | Site URL fell back to `http://localhost:3000` silently, so an indexable build could publish localhost links.                                                                                                                                                                                                                                                                                       | **Fixed.** `src/lib/site-url.ts` stops an indexable production build without an https `NEXT_PUBLIC_SITE_URL`. 7 unit tests.                                                                                                                                                                                                 |
| 4   | Medium   | Testing       | Firefox and WebKit could not be downloaded in the build environment (HTTP 403 from the download host).                                                                                                                                                                                                                                                                                             | **Fixed.** GitHub Actions runs the suite in all three engines on every pull request (decision 1).                                                                                                                                                                                                                           |
| 5   | Low      | Performance   | Hero images preloaded without `fetchpriority="high"`; one pre-audit run showed about 2.1 s mobile LCP on About and Projects.                                                                                                                                                                                                                                                                       | **Fixed.** `preload` (replacing `priority`, deprecated in Next.js 16) plus `fetchPriority="high"`. Without the high priority, About's mobile LCP varied from 1.06 to 2.28 s across 3 runs; with it, 1.05 to 1.06 s. The pre-audit's 2.1 s was a cold image-optimiser cache: warm-cache medians on `main` were 0.9 to 1.1 s. |
| 6   | Low      | Performance   | Four font files preloaded on every page.                                                                                                                                                                                                                                                                                                                                                           | **Kept.** All four are used in the first screen of every page checked (4 pages, 2 sizes), so each preload is needed.                                                                                                                                                                                                        |
| 7   | Low      | Performance   | 11 KB render-blocking CSS file.                                                                                                                                                                                                                                                                                                                                                                    | **Kept.** Tried Next.js `experimental.inlineCss`; it made LCP worse on every page (mobile medians +60 to +200 ms; see "CSS inlining" below), so it was not adopted.                                                                                                                                                         |
| 8   | Low      | Performance   | 14 KB legacy JavaScript and 30 to 66 KB unused JavaScript reported.                                                                                                                                                                                                                                                                                                                                | **Kept.** The legacy code is Next.js's own polyfill chunk (`Array.prototype.at`, `Object.hasOwn` and similar) for its supported browsers; no project setting removes it. The unused code is framework code. TBT stays under 150 ms on mobile.                                                                               |
| 9   | Low      | Security      | `X-Powered-By: Next.js` on every response.                                                                                                                                                                                                                                                                                                                                                         | **Fixed.** `poweredByHeader: false`. Tested.                                                                                                                                                                                                                                                                                |
| 10  | Low      | Accessibility | Form radios and checkbox were 20 x 20 px, under the 24 px of WCAG 2.5.8.                                                                                                                                                                                                                                                                                                                           | **Fixed.** Now 24 x 24 px. Target-size test on 8 pages.                                                                                                                                                                                                                                                                     |
| 11  | Low      | Privacy       | `/styleguide` is reachable in production builds.                                                                                                                                                                                                                                                                                                                                                   | **Kept,** as approved: it holds only design tokens and components. Tested noindex and absent from the sitemap.                                                                                                                                                                                                              |
| 12  | Decision | Images        | Every image is a generated, labelled placeholder.                                                                                                                                                                                                                                                                                                                                                  | **Kept** (decision 3). Photography deferred.                                                                                                                                                                                                                                                                                |
| 13  | Medium   | Security      | Found during the audit: on `/contact`, the browser reported a CSP violation (`script-src blocked eval`). Zod 4 probes for `eval` support with `new Function` to speed up parsing.                                                                                                                                                                                                                  | **Fixed.** `z.config({ jitless: true })` in `src/lib/validation.ts` skips the probe. The CSP browser tests now pass on every page and interaction.                                                                                                                                                                          |
| 14  | Medium   | Accessibility | Found during the audit: text field and option borders were `charcoal-950` at 30% opacity, 2.1:1 against white, under the 3:1 of WCAG 1.4.11.                                                                                                                                                                                                                                                       | **Fixed.** 60% opacity, about 4.5:1. Test: "WCAG 2.2 non-text contrast".                                                                                                                                                                                                                                                    |
| 15  | Medium   | Browsers      | Found by the first WebKit CI run: the form's character counter did not show "0 of 2 000 characters" in WebKit. Numbers were formatted with the browser's `toLocaleString("en-ZA")`, and WebKit's locale data differs from Chromium, Firefox and Node, so the text differed by browser and could change during hydration. Rand amounts in the client-rendered budget options had the same exposure. | **Fixed.** `formatNumber` and `formatZAR` in `src/lib/format.ts` group digits by hand with non-breaking spaces; 3 unit tests pin the output to Node's en-ZA format. A new test checks that no page logs an error or hydration warning.                                                                                      |
| 16  | Low      | Lightbox      | Found by the Firefox CI run: clicking the empty side margins of the open image viewer did not close it once the opening transition had finished (only the dialog edge and the figure's own empty space did). Chromium passed only because its click landed during the transition.                                                                                                                  | **Fixed.** Every empty area around the image closes the viewer (`data-backdrop`); the test now waits for the transition and fails without the fix in Chromium too.                                                                                                                                                          |

### CSS inlining (issue 7)

A copy of this branch was built with `experimental.inlineCss: true` and
measured against this branch, three interleaved Lighthouse runs per page.

| Page (mobile)             | External CSS: LCP | Inlined CSS: LCP | Difference |
| ------------------------- | ----------------- | ---------------- | ---------- |
| Home                      | 907               | 1020             | +113       |
| About                     | 1057              | 2267             | +1210      |
| Services                  | 909               | 995              | +86        |
| Projects                  | 1132              | 1209             | +77        |
| Case study (Kestrel Lane) | 908               | 994              | +86        |
| Process                   | 905               | 1038             | +133       |
| Contact                   | 762               | 966              | +204       |

About had only 2 valid inlined runs (1,131 and 2,267 ms; the table shows the
higher). Even the faster one was slower than external CSS (1,057 ms). Every
other page was slower by 77 to 204 ms.

Inlining removed the stylesheet request but made every HTML response about
11 KB larger, which cost more than it saved under simulated mobile
conditions. External CSS is also cached between pages, which inlining loses.

### Test-tool problems found by the new browsers (not site issues)

- **Layout-shift tests measured nothing outside Chromium.** Firefox and
  WebKit do not report layout shifts, so those tests passed there without
  measuring. They now skip outside Chromium with that reason, and CLS stays
  covered by the Chromium runs and Lighthouse.
- **Firefox: axe colour-contrast on a fading-in panel.** axe measured the
  form's success panel half-way through its 200 ms fade-in and reported
  3.01:1 contrast. At rest the text passes. All axe checks now wait for
  time-based animations to finish first (`tests/e2e/helpers/axe.ts`).
- **Firefox: tab crash during an axe run.** In the form's error-state test
  the Firefox tab crashed every time axe ran. A diagnostic test in CI ran 14
  variations of the steps twice each. The crash happened in every variation
  that called Playwright's `toBeFocused()` on the focused `<select>` before
  axe (4 of 4, with or without waiting or reduced motion), and in none of the
  others (10 of 10), including one that checks the same focus with
  `page.evaluate` instead, and runs with only some of the axe rules. So the trigger is the combination of two test
  tools, not the page. The axe check of the error state now runs in its own
  test without that assertion (focus is still asserted in the test before
  it), so no check was dropped. Real visitors never run either tool.

## What is still outside this phase

- Deployment, a domain, HTTPS-only headers (HSTS), and removing `noindex`.
- Real photography (decision 3).
- Testing with real screen readers and real devices.
- Throttled measurements on a real network: all numbers here are local, with
  Lighthouse's simulated throttling.
