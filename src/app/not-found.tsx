import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/** Custom 404: keeps visitors on the site with clear routes onward. */
export default function NotFound() {
  return (
    <main id="main" className="flex flex-1 flex-col">
      <Section tone="dark" spacing="lg" className="flex flex-1 items-center">
        <p
          aria-hidden="true"
          className="font-display text-[clamp(5rem,3rem+12vw,12rem)] leading-none font-extrabold text-white/5 font-stretch-expanded"
        >
          404
        </p>
        <SectionHeading
          as="h1"
          tone="dark"
          eyebrow="Error 404"
          title="This page isn’t on the plans"
          intro="The page you’re looking for doesn’t exist, has moved, or hasn’t been built yet."
          className="-mt-10 sm:-mt-16"
        />
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/" size="lg" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href={site.primaryCta.href} size="lg" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </Section>
    </main>
  );
}
