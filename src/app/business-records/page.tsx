import { ConstructionScene } from "@/components/brand/ConstructionScene";
import { DeliverableVisual, type DeliverableKind } from "@/components/mockups/DeliverableVisual";
import { RecordsDashboardMock } from "@/components/mockups/RecordsDashboardMock";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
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

/** Which drawing illustrates each setup item, in content order. */
const deliverableKinds: DeliverableKind[] = ["folders", "workbook", "guide", "feedback"];

export default function BusinessRecordsPage() {
  const { delivery } = content;
  return (
    <main id="main">
      <PageHero
        {...content.hero}
        visual={
          <div className="relative pb-10 sm:pr-10">
            <ConstructionScene
              id="records-scene"
              className="pointer-events-none absolute -top-16 -right-16 w-[130%] max-w-none opacity-25"
            />
            <RecordsDashboardMock rows={false} className="relative" />
            <div className="absolute top-36 -left-10 hidden w-60 rounded-lg glass p-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] xl:block">
              <DeliverableVisual kind="folders" className="h-40" />
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={content.cta.primary.href} size="lg" arrow>
            {content.cta.primary.label}
          </ButtonLink>
          <ButtonLink href="/demo/business-records" size="lg" variant="secondary">
            See a sample workbook
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="white" aria-labelledby="setup-heading">
        <SectionHeading
          id="setup-heading"
          eyebrow={content.setup.eyebrow}
          title={content.setup.title}
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.setup.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(index % 4) as 0 | 1 | 2 | 3}
              className="group flex flex-col rounded-xl glass p-4 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:border-lime-400/30"
            >
              <DeliverableVisual kind={deliverableKinds[index] ?? "guide"} />
              <span
                aria-hidden="true"
                className="mt-5 px-2 font-mono text-xs tracking-widest text-lime-400"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 px-2 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 px-2 pb-2 text-sm text-steel-300">{item.description}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="needs-heading">
        <SectionHeading
          id="needs-heading"
          eyebrow={content.needs.eyebrow}
          title={content.needs.title}
        />
        <FeatureGrid items={content.needs.items} numbered={false} className="mt-12" />
      </Section>

      <Section tone="white" aria-labelledby="delivery-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              id="delivery-heading"
              eyebrow={delivery.eyebrow}
              title={delivery.title}
            />
            <div className="mt-6 space-y-4 text-steel-300">
              {delivery.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="grid gap-8 lg:col-span-7">
            <ol className="relative space-y-5 before:absolute before:top-4 before:bottom-4 before:left-[1.125rem] before:w-px before:bg-linear-to-b before:from-lime-400 before:to-white/10">
              {delivery.steps.map((step, index) => (
                <li key={step} className="relative flex gap-5">
                  <span
                    aria-hidden="true"
                    className="relative grid size-9 shrink-0 place-items-center rounded-full border border-lime-400/60 bg-charcoal-900 font-mono text-xs text-lime-400"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-1.5">{step}</span>
                </li>
              ))}
            </ol>
            <div className="rounded-xl border-l-2 glass border-l-lime-400 p-6 text-white sm:p-8">
              <h3 className="text-h3 font-semibold">{delivery.excluded.title}</h3>
              <ul className="mt-5 space-y-2 text-sm text-steel-300">
                {delivery.excluded.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime-400" />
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
