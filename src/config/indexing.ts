/**
 * Search-engine indexing, kept separate for previews and production.
 *
 * - Previews (Vercel preview deployments), local builds and any unknown host
 *   are always noindex, whatever is set below.
 * - The production deployment is indexed only once the owner has approved
 *   it: set PRODUCTION_INDEXING_APPROVED to true in a reviewed change, and set
 *   NEXT_PUBLIC_SITE_URL to the real address (src/lib/site-url.ts stops an
 *   indexable build without it). A unit test guards the current value.
 *
 * The result drives the robots meta tag, robots.txt, the sitemap link and the
 * X-Robots-Tag response header. Kept free of imports so next.config.ts can
 * read it.
 */
export const PRODUCTION_INDEXING_APPROVED = false;

export type DeploymentEnv = "production" | "preview" | "development";

/** Where this build runs, from Vercel's system variables; anything else counts as development. */
export function deploymentEnv(
  env: Record<string, string | undefined> = process.env,
): DeploymentEnv {
  const value = env.VERCEL_ENV ?? env.NEXT_PUBLIC_VERCEL_ENV;
  return value === "production" || value === "preview" ? value : "development";
}

export function shouldNoIndex(approved: boolean, env: DeploymentEnv): boolean {
  return !(approved && env === "production");
}

export const SITE_NO_INDEX = shouldNoIndex(PRODUCTION_INDEXING_APPROVED, deploymentEnv());
