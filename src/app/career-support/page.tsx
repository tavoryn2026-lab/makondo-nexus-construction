import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { careerSupport as content } from "@/content/career-support";
import { buildMetadata } from "@/lib/seo";
import { X } from "lucide-react";

// Kept out of search results, like the live site's preview page, until the
// owner confirms the service details.
export const metadata = buildMetadata({
  title: "Career Support (preview)",
  description:
    "Career Support is a proposed Makondo Nexus service in development. Orders, payments and CV uploads are not open.",
  path: "/career-support",
  noIndex: true,
});

export default function CareerSupportPage() {
  return (
    <main id="main">
      <PageHero {...content.hero}>
        <Badge variant="placeholder">Not open for orders</Badge>
      </PageHero>
      <Section tone="white" aria-labelledby="status-heading">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="status-heading" className="text-h2 font-bold">
              {content.status.title}
            </h2>
            <div className="mt-6 space-y-4 text-lead text-charcoal-600">
              {content.status.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ButtonLink href="/contact?service=other" variant="outline" arrow className="mt-8">
              Ask a question
            </ButtonLink>
          </div>
          <div className="border-l-4 border-orange-500 bg-charcoal-950 p-6 text-white sm:p-8">
            <h2 className="text-h3 font-semibold">{content.boundaries.title}</h2>
            <ul className="mt-5 space-y-2 text-sm text-steel-300">
              {content.boundaries.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </main>
  );
}
