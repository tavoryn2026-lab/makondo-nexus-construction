import { Wordmark } from "@/components/brand/Wordmark";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

/**
 * Temporary home page while the design system is built. The full home page
 * (hero, services, featured projects, process and calls to action) arrives in
 * Phase 4.
 */
export default function HomePage() {
  return (
    <main id="main" className="flex flex-1 flex-col">
      <Section tone="dark" spacing="lg" className="flex flex-1 items-center">
        <Eyebrow tone="dark">Design system build</Eyebrow>
        <h1 className="mt-5 max-w-5xl text-display font-extrabold text-white uppercase font-stretch-expanded">
          {site.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lead text-steel-300">{site.tagline}</p>
        <p className="mt-10 max-w-2xl border-l-2 border-orange-500 pl-4 text-sm text-steel-400">
          {site.demoNotice} The full website is in development.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/styleguide" size="lg" arrow>
            View the design system
          </ButtonLink>
        </div>
        <div className="mt-16 hidden border-t border-white/10 pt-8 sm:block">
          <Wordmark tone="dark" size="lg" />
        </div>
      </Section>
    </main>
  );
}
