import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Only implemented, indexable routes belong here. Add each page when it is
 * built (About, Services, Projects, Process and Contact arrive in Phase 4).
 * /styleguide is intentionally excluded: it is an internal page marked noindex.
 */
const routes: { path: string; priority: number }[] = [{ path: "/", priority: 1 }];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
