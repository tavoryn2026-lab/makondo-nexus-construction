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

All photographs are listed in one registry, `src/content/images.ts`. It is
currently empty: the site uses no stock or invented photography. The home hero
is a coded blueprint scene (`src/components/brand/ConstructionScene.tsx`) and the
About page shows a typographic profile card
(`src/components/sections/DirectorCard.tsx`), both built from verified text.

To add a photograph once the company supplies it with permission:

1. Save the photo in `public/images`.
2. Add it to `src/content/images.ts` with `src`, `alt` (describe what the photo
   shows), `width` and `height`.
3. Reference it from the content file, for example `photo:
images.directorPortrait` in `src/content/about.ts` (the profile card is then
   replaced by the photo), or pass `image` to the home `PageHero`.
4. Add a row to `public/images/CREDITS.md`.

Run `pnpm test:e2e`: the content tests fail if a photograph's file is missing,
its alt text is too short or it is still marked as a placeholder. Recommended
sizes:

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
