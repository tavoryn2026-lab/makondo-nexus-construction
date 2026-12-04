import Link from "next/link";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

/**
 * Temporary home page for Phase 1. The full home page (hero, services,
 * featured projects, process and calls to action) is built in Phase 4.
 */
export default function HomePage() {
  return (
    <main id="main" className="flex flex-1 items-center bg-charcoal-950 bg-blueprint text-white">
      <div className="mx-auto w-full max-w-site px-6 py-24 sm:px-10">
        <p className="font-mono text-eyebrow tracking-[0.2em] text-orange-500 uppercase">
          Foundation build
        </p>
        <h1 className="mt-4 max-w-4xl text-display font-extrabold uppercase font-expanded">
          {site.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lead text-steel-300">{site.tagline}</p>
        <p className="mt-10 max-w-2xl border-l-2 border-orange-500 pl-4 text-sm text-steel-400">
          {site.demoNotice} The full website is in development.
        </p>
        <Link
          href="/styleguide"
          className="mt-10 inline-flex min-h-11 items-center bg-orange-500 px-6 font-semibold text-charcoal-950 transition-colors hover:bg-orange-400"
        >
          View the design tokens
        </Link>
      </div>
    </main>
  );
}
