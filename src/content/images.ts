import type { ImageAsset } from "@/types/content";

/**
 * Image registry: every photograph used on the site, in one place.
 *
 * It is empty on purpose. The site uses no stock or invented photography:
 * the heroes use a coded blueprint scene (ConstructionScene) and the About page
 * shows a typographic profile card (DirectorCard). When the company supplies
 * a photo and permission to use it, add it here, record it in
 * public/images/CREDITS.md and reference it from the content file, for
 * example `photo: images.directorPortrait` in src/content/about.ts.
 */
export const images = {} satisfies Record<string, ImageAsset>;
