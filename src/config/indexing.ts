/**
 * Keep the site out of search engines while it is a demonstration.
 *
 * This one value drives the robots meta tag, robots.txt, the sitemap link and
 * the X-Robots-Tag response header. Setting it to false is a deliberate
 * decision: an indexable production build also needs NEXT_PUBLIC_SITE_URL
 * (see src/lib/site-url.ts), and a unit test fails while it is false.
 *
 * Kept free of imports so next.config.ts can read it.
 */
export const SITE_NO_INDEX = true;
