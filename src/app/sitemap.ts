import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Only implemented, indexable routes belong here. /career-support (a
 * preview, noindex like on the live site) and /styleguide (internal) are
 * intentionally left out.
 */
export const sitemapRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/tender-pricing", priority: 0.9 },
  { path: "/business-records", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/contact", priority: 0.9 },
  { path: "/privacy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapRoutes.map(({ path, priority }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
