import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/**
 * Only implemented routes belong here: the six main pages and one case study
 * per project. /styleguide is intentionally excluded: it is an internal page
 * marked noindex.
 */
const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about", priority: 0.8 },
  { path: "/services", priority: 0.9 },
  { path: "/projects", priority: 0.8 },
  { path: "/process", priority: 0.7 },
  { path: "/contact", priority: 0.9 },
  ...projects.map((project) => ({ path: `/projects/${project.slug}`, priority: 0.6 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
