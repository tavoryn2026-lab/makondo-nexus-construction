import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { privacy } from "@/content/privacy";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy",
  description:
    "How the Makondo Nexus website handles your information: nothing you type is collected, sent or stored.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHero {...privacy.hero} />
      <Section tone="white" aria-label="Privacy notice">
        <div className="max-w-3xl">
          <p className="text-sm text-charcoal-600">Last updated {privacy.updated}</p>
          {privacy.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-h3 font-semibold">{section.title}</h2>
              <div className="mt-4 space-y-4 text-charcoal-600">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <section className="mt-10">
            <h2 className="flex flex-wrap items-center gap-3 text-h3 font-semibold">
              Privacy contact <Badge variant="placeholder" />
            </h2>
            <p className="mt-4 text-charcoal-600">
              The contact for privacy requests and the Information Officer are still to be confirmed
              by Makondo Nexus.
            </p>
          </section>
        </div>
      </Section>
    </main>
  );
}
