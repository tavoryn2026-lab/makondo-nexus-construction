import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { businessRecords as content } from "@/content/business-records";
import { buildMetadata } from "@/lib/seo";
import { X } from "lucide-react";

export const metadata = buildMetadata({
  title: "Business records and administration",
  description:
    "Practical filing systems, configured records workbooks and short operating guides for owner-managed South African businesses.",
  path: "/business-records",
  shareImage: { label: "Business records", title: content.hero.title },
});

export default function BusinessRecordsPage() {
  const { delivery } = content;
  return (
    <main id="main">
      <PageHero {...content.hero} />

      <Section tone="white" aria-labelledby="setup-heading">
        <SectionHeading
          id="setup-heading"
          eyebrow={content.setup.eyebrow}
          title={content.setup.title}
        />
        <FeatureGrid items={content.setup.items} className="mt-12 border border-concrete-200" />
      </Section>

      <Section aria-labelledby="needs-heading">
        <SectionHeading
          id="needs-heading"
          eyebrow={content.needs.eyebrow}
          title={content.needs.title}
        />
        <FeatureGrid
          items={content.needs.items}
          numbered={false}
          className="mt-12 border border-concrete-200"
        />
      </Section>

      <Section tone="white" aria-labelledby="delivery-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="delivery-heading"
              eyebrow={delivery.eyebrow}
              title={delivery.title}
            />
            <div className="mt-6 space-y-4 text-charcoal-600">
              {delivery.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-8 lg:col-span-7">
            <ol className="space-y-4">
              {delivery.steps.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center border-2 border-green-500 font-mono text-sm"
                  >
                    {index + 1}
                  </span>
                  <span className="pt-1.5">{step}</span>
                </li>
              ))}
            </ol>
            <div className="border-l-4 border-green-500 bg-charcoal-950 p-6 text-white sm:p-8">
              <h3 className="text-h3 font-semibold">{delivery.excluded.title}</h3>
              <ul className="mt-5 space-y-2 text-sm text-steel-300">
                {delivery.excluded.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand content={content.cta} />
    </main>
  );
}
