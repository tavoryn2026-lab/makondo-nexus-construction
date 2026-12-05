# Swapping in real brand assets

The site ships with a coded text wordmark and generated placeholder images.
The company's real logo (a blue and green "MN" mark) and director photo can
replace them without editing components, once the owner supplies the files
and confirms permission to use them.

## Logo

1. Export the logo as SVG (preferred) in two versions: one for dark backgrounds
   and one for light backgrounds.
2. Save them as `public/brand/logo-on-dark.svg` and `public/brand/logo-on-light.svg`.
3. In `src/config/brand.ts`, set `logoMode: "image"` and update `logo.width` and
   `logo.height` to the artwork's proportions (displayed height is about 48 px).

## Favicon and app icon

Replace `src/app/icon.svg` (square, simple shapes, legible at 16 px). Optionally
add `src/app/apple-icon.png` at 180 × 180 px.

## Colours and fonts

Brand colours and font families are tokens in the `@theme` block of
`src/app/globals.css`. Change the hex values there; keep the contrast notes up to
date (body text needs at least 4.5:1). Fonts are loaded in `src/app/layout.tsx`.

## Photographs

All images are listed in one registry, `src/content/images.ts`. The site
currently uses generated line-drawing placeholders (see
`scripts/placeholders/generate.py`), each labelled "Image placeholder".

To replace a placeholder with a photograph:

1. Save the photo at the same path in `public/images` (or add a new file).
2. In `src/content/images.ts`, update `alt` (describe what the photo shows),
   `width` and `height`, remove `isPlaceholder`, and add a `credit`.
3. Add a row to `public/images/CREDITS.md`.

Run `pnpm test:e2e`: the content tests fail if a photograph has no credit or
alt text. Recommended sizes:

| Use                        | Minimum size   | Aspect ratio |
| -------------------------- | -------------- | ------------ |
| Page heroes                | 2400 × 1350 px | 16:9         |
| Project cover              | 1600 × 1200 px | 4:3          |
| Gallery and service images | 1600 × 1067 px | 3:2          |

Avoid photos that show identifiable real buildings, company branding or
people's faces in a way that implies they work for the company.

## Company details

Name, contact details, service areas and the demonstration notice live in
`src/content/site.ts`. When the details become real, set `isPlaceholder: false`
on each contact entry and, when the site should appear in search engines, set
`noIndex: false`.
