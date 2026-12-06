/** Address used for local work when no public address has been chosen. */
export const LOCAL_SITE_URL = "http://localhost:3000";

interface ResolveSiteUrlInput {
  /** Value of NEXT_PUBLIC_SITE_URL, if set. */
  envUrl: string | undefined;
  /** Whether the site asks search engines not to index it. */
  noIndex: boolean;
  /** True for `next build` and `next start` (NODE_ENV === "production"). */
  isProduction: boolean;
  /**
   * The host Vercel gives this deployment (VERCEL_PROJECT_PRODUCTION_URL in
   * production, VERCEL_BRANCH_URL or VERCEL_URL in previews), without a scheme.
   */
  deploymentHost?: string;
}

/** The deployment's own host on Vercel, if this build runs there. */
export function vercelHost(env: Record<string, string | undefined> = process.env) {
  const host =
    env.VERCEL_ENV === "production"
      ? (env.VERCEL_PROJECT_PRODUCTION_URL ?? env.VERCEL_URL)
      : (env.VERCEL_BRANCH_URL ?? env.VERCEL_URL);
  return host?.trim() || undefined;
}

/**
 * Work out the site's absolute address, used for canonical links, the
 * sitemap, Open Graph tags and structured data.
 *
 * Order: NEXT_PUBLIC_SITE_URL, then the deployment's own Vercel address (so
 * previews never publish localhost links), then localhost for local work.
 * An indexable production build without NEXT_PUBLIC_SITE_URL stops the build:
 * the real address must be chosen deliberately.
 */
export function resolveSiteUrl({
  envUrl,
  noIndex,
  isProduction,
  deploymentHost,
}: ResolveSiteUrlInput): string {
  const value = envUrl?.trim();

  if (!value) {
    if (noIndex && deploymentHost) return `https://${deploymentHost.replace(/^https?:\/\//, "")}`;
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
