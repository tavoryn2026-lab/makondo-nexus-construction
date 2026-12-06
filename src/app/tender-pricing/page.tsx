import { ConstructionScene } from "@/components/brand/ConstructionScene";
import { WorkbookMock } from "@/components/mockups/WorkbookMock";
import { ProcessSteps } from "@/components/process/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { BoqLineCheck } from "@/components/services/BoqLineCheck";
import { TierCards } from "@/components/services/TierCards";
import { Accordion } from "@/components/ui/Accordion";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps, tenderTiers } from "@/content/services";
import { tenderPricing as content } from "@/content/tender-pricing";
import { buildMetadata } from "@/lib/seo";
import { FileText, X } from "lucide-react";

export const metadata = buildMetadata({
  title: "Tender pricing and BOQ reviews",
  description:
    "Written tender reviews and pricing workbooks for South African construction SMMEs. Published starting fees and a practical scope.",
  path: "/tender-pricing",
  shareImage: { label: "Tender pricing", title: content.hero.title },
});

export default function TenderPricingPage() {
  return (
    <main id="main">
      <PageHero
        {...content.hero}
        visual={
          <div className="relative">
            <ConstructionScene
              id="tender-scene"
              className="pointer-events-none absolute -top-16 -right-16 w-[130%] max-w-none opacity-35"
            />
            <WorkbookMock compact className="relative" />
          </div>
        }
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={content.cta.primary.href} size="lg" arrow>
            {content.cta.primary.label}
          </ButtonLink>
          <ButtonLink href="#example-heading" size="lg" variant="secondary">
            Try the BOQ line check
          </ButtonLink>
        </div>
      </PageHero>

      <Section tone="white" aria-labelledby="tiers-heading">
        <SectionHeading
          id="tiers-heading"
          eyebrow={content.tiers.eyebrow}
          title={content.tiers.title}
          intro={content.tiers.intro}
        />
        <div className="mt-12">
          <TierCards tiers={tenderTiers} />
        </div>
        <p className="mt-6 text-sm text-steel-300">{content.tiers.note}</p>
      </Section>

      <Section aria-labelledby="inputs-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            id="inputs-heading"
            eyebrow={content.inputs.eyebrow}
            title={content.inputs.title}
            intro={content.inputs.intro}
            className="lg:col-span-5"
          />
          <ul className="grid gap-3 self-start sm:grid-cols-2 lg:col-span-7">
            {content.inputs.items.map((item, index) => (
              <li
                key={item}
                className="flex items-center gap-4 rounded-lg glass p-4 transition-colors duration-300 hover:border-lime-400/30"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-md border border-white/10 bg-charcoal-950 text-lime-400">
                  <FileText aria-hidden="true" className="size-5" />
                </span>
                <span className="flex-1">{item}</span>
                <span aria-hidden="true" className="font-mono text-[0.625rem] text-steel-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="example-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            id="example-heading"
            eyebrow={content.example.eyebrow}
            title={content.example.title}
            intro={content.example.intro}
            className="lg:col-span-5"
          />
          <div className="min-w-0 lg:col-span-7">
            <BoqLineCheck {...content.example} />
          </div>
        </div>
      </Section>

      <Section tone="dark" aria-labelledby="process-heading">
        <SectionHeading
          id="process-heading"
          tone="dark"
          eyebrow={content.process.eyebrow}
          title={content.process.title}
        />
        <div className="mt-12">
          <ProcessSteps steps={processSteps} />
        </div>
      </Section>

      <Section tone="white" aria-labelledby="faq-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              id="faq-heading"
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
            />
            <h3 className="mt-10 font-mono text-xs tracking-widest uppercase">
              {content.boundaries.title}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-steel-300">
              {content.boundaries.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <Accordion
            name="tender-faq"
            className="lg:col-span-8"
            items={content.faq.items.map((item, index) => ({
              id: `faq-${index + 1}`,
              title: item.question,
              content: <p>{item.answer}</p>,
            }))}
          />
        </div>
      </Section>

      <CtaBand content={content.cta} />
    </main>
  );
}
