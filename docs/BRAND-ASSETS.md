# Swapping in real brand assets

The site ships with a coded text wordmark and free-licence placeholder
photography. Real assets can replace them without editing components.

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

Image paths live in the content files in `src/content`. To replace a photo,
overwrite the file with the same name, or add a new file and update its path,
alt text, width and height in the content file. Recommended sizes:

| Use                        | Minimum size   | Aspect ratio |
| -------------------------- | -------------- | ------------ |
| Page heroes                | 2400 × 1350 px | 16:9         |
| Project cover              | 1600 × 1200 px | 4:3          |
| Gallery and service images | 1600 × 1067 px | 3:2          |

Update `public/images/CREDITS.md` for any image you did not create yourself.

## Company details

Name, contact details, service areas and the demonstration notice live in
`src/content/site.ts`. When the details become real, set `isPlaceholder: false`
on each contact entry and, when the site should appear in search engines, set
`noIndex: false`.
