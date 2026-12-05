/** Address used for local work when no public address has been chosen. */
export const LOCAL_SITE_URL = "http://localhost:3000";

interface ResolveSiteUrlInput {
  /** Value of NEXT_PUBLIC_SITE_URL, if set. */
  envUrl: string | undefined;
  /** Whether the site asks search engines not to index it. */
  noIndex: boolean;
  /** True for `next build` and `next start` (NODE_ENV === "production"). */
  isProduction: boolean;
}

/**
 * Work out the site's absolute address, used for canonical links, the
 * sitemap, Open Graph tags and structured data.
 *
 * While the site is noindex, falling back to localhost is harmless: nothing
 * is meant to be crawled. An indexable production build without a real
 * address would publish localhost links, so that case stops the build.
 */
export function resolveSiteUrl({ envUrl, noIndex, isProduction }: ResolveSiteUrlInput): string {
  const value = envUrl?.trim();

  if (!value) {
    if (!noIndex && isProduction) {
      throw new Error(
        "NEXT_PUBLIC_SITE_URL must be set for an indexable production build. " +
          "Set it to the site's public address, or keep site.noIndex true.",
      );
    }
    return LOCAL_SITE_URL;
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: "${value}"`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`NEXT_PUBLIC_SITE_URL must use http or https: "${value}"`);
  }
  if (!noIndex && isProduction && url.protocol !== "https:") {
    throw new Error(`NEXT_PUBLIC_SITE_URL must use https for an indexable build: "${value}"`);
  }
  // Origin only: no path, query or trailing slash, so `${url}/about` is valid.
  return url.origin;
}
