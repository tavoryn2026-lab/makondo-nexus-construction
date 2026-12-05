import { ProcessSteps } from "@/components/process/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PageHero } from "@/components/sections/PageHero";
import { BoqSheetVisual } from "@/components/services/BoqSheetVisual";
import { JsonLd } from "@/components/seo/JsonLd";
import { BoqLineCheck } from "@/components/services/BoqLineCheck";
import { ServiceLineCards } from "@/components/services/ServiceLineCards";
import { TierCards } from "@/components/services/TierCards";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { facts } from "@/content/facts";
import { home } from "@/content/home";
import { processSteps, serviceLines, tenderTiers } from "@/content/services";
import { site } from "@/content/site";
import { tenderPricing } from "@/content/tender-pricing";
import { buildMetadata } from "@/lib/seo";
import { Check } from "lucide-react";

export const metadata = buildMetadata({ path: "/" });

/**
 * Structured data with only verified facts (src/content/facts.ts): name,
 * legal name, registered office and published contact details. No ratings,
 * reviews or opening hours.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  description: site.description,
  email: facts.email,
  telephone: facts.phoneInternational,
  address: {
    "@type": "PostalAddress",
    streetAddress: "20 Sweet Thorn Crescent, Ngwenya River Estate",
    addressLocality: "Brits",
    addressRegion: "North West",
    postalCode: "0250",
    addressCountry: "ZA",
  },
  areaServed: { "@type": "Country", name: "South Africa" },
  founder: { "@type": "Person", name: facts.director.name, jobTitle: facts.director.role },
};

export default function HomePage() {
  const { hero } = home;
  return (
    <main id="main">
      <JsonLd data={organizationJsonLd} />
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        highlight={hero.highlight}
        intro={hero.intro}
        visual={<BoqSheetVisual />}
        size="large"
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={hero.primaryCta.href} size="lg" arrow>
            {hero.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} size="lg" variant="secondary">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
          {home.keyFacts.map((fact) => (
            <div key={fact.label} className="bg-charcoal-950/85 p-4 backdrop-blur">
              <dt className="text-xs text-steel-400">{fact.label}</dt>
              <dd className="mt-1 font-display font-semibold text-white">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <Section tone="white" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="Two services, one way of working"
          intro={site.description}
        />
        <div className="mt-12">
          <ServiceLineCards lines={serviceLines} />
        </div>
      </Section>

      <Section aria-labelledby="tenders-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="tenders-heading" {...home.tenders} />
          <ButtonLink
            href="/tender-pricing"
            variant="outline"
            arrow
            className="self-start md:self-auto"
          >
            Tender pricing in full
          </ButtonLink>
        </div>
        <div className="mt-12">
          <TierCards tiers={tenderTiers} />
        </div>
        <p className="mt-6 text-sm text-charcoal-600">Prices are in rand. VAT is not charged.</p>
      </Section>

      <Section tone="white" aria-labelledby="boq-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            id="boq-heading"
            eyebrow={tenderPricing.example.eyebrow}
            title={tenderPricing.example.title}
            intro={tenderPricing.example.intro}
            className="lg:col-span-5"
          />
          <div className="min-w-0 lg:col-span-7">
            <BoqLineCheck {...tenderPricing.example} />
          </div>
        </div>
      </Section>

      <Section tone="dark" aria-labelledby="process-heading">
        <SectionHeading id="process-heading" tone="dark" {...home.process} />
        <div className="mt-12">
          <ProcessSteps steps={processSteps} />
        </div>
      </Section>

      <Section tone="white" aria-labelledby="records-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            id="records-heading"
            eyebrow={home.records.eyebrow}
            title={home.records.title}
            intro={home.records.intro}
            className="lg:col-span-6"
          />
          <div className="lg:col-span-6">
            <ul className="space-y-3">
              {home.records.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-blue-700" />
                  {point}
                </li>
              ))}
            </ul>
            <ButtonLink href="/business-records" variant="outline" arrow className="mt-8">
              Business records in full
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="director-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            id="director-heading"
            eyebrow={home.director.eyebrow}
            title={home.director.title}
            className="lg:col-span-5"
          />
          <div className="space-y-4 text-lead text-charcoal-600 lg:col-span-7">
            {home.director.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ButtonLink href={home.director.cta.href} variant="outline" arrow className="mt-4">
              {home.director.cta.label}
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="boundaries-heading">
        <SectionHeading
          id="boundaries-heading"
          eyebrow={home.boundaries.eyebrow}
          title={home.boundaries.title}
          intro={home.boundaries.intro}
        />
        <FeatureGrid items={home.boundaries.items} className="mt-12 border border-concrete-200" />
        <p className="mt-8 flex flex-wrap items-center gap-3 text-sm text-charcoal-600">
          <Badge variant="preview" />
          {site.previewNotice}
        </p>
      </Section>

      <CtaBand content={home.cta} />
    </main>
  );
}
