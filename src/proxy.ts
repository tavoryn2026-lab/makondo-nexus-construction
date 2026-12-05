import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";

const projectSlugs = new Set(projects.map((project) => project.slug));

/**
 * Return a real 404 status for unknown case studies.
 *
 * With Cache Components, /projects/[slug] streams its prerendered shell
 * before the page can call notFound(), so an unknown slug would show the 404
 * page with a 200 status (a "soft 404"). Checking the slug here, before
 * rendering starts, is the approach the Next.js docs recommend. The page keeps
 * its own notFound() call as a second line of defence.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !projectSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/project-not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/projects/:slug",
};
