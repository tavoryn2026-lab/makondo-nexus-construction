import { ConstructionScene } from "@/components/brand/ConstructionScene";
import { DirectorCard } from "@/components/sections/DirectorCard";
import { Container } from "@/components/ui/Container";
import { ProcessSteps } from "@/components/process/ProcessSteps";
import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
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
      </PageHero>

      <StatsBand label="Key facts" stats={home.keyFacts} />

      <Section tone="dark" aria-labelledby="services-heading">
        <SectionHeading
          id="services-heading"
          tone="dark"
          eyebrow="Services"
          title="Two services, one way of working"
          intro={site.description}
        />
        <div className="mt-12">
          <ServiceLineCards lines={serviceLines} />
        </div>
      </Section>

      <section aria-labelledby="tenders-heading">
        <div className="relative isolate overflow-hidden bg-charcoal-950 nexus-glow pt-20 pb-40 text-white sm:pt-28 sm:pb-48">
          <ConstructionScene
            id="tenders-scene"
            className="pointer-events-none absolute top-1/2 right-[-12%] -z-10 hidden w-[60%] max-w-[860px] -translate-y-1/2 opacity-40 lg:block"
          />
          <Container>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <SectionHeading id="tenders-heading" tone="dark" {...home.tenders} />
              <ButtonLink
                href="/tender-pricing"
                variant="secondary"
                arrow
                className="self-start md:self-auto"
              >
                Tender pricing in full
              </ButtonLink>
            </div>
          </Container>
        </div>
        <div className="bg-concrete-50 blueprint-light pb-20 sm:pb-28">
          <Container>
            <div className="relative -mt-28 shadow-[0_40px_80px_-40px_rgb(26_27_30/0.5)] sm:-mt-32">
              <TierCards tiers={tenderTiers} />
            </div>
            <p className="mt-6 text-sm text-charcoal-600">
              Prices are in rand. VAT is not charged.
            </p>
          </Container>
        </div>
      </section>

      <Section tone="white" aria-labelledby="boq-heading" className="border-t border-concrete-200">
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

      <Section tone="dark" aria-labelledby="director-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <DirectorCard
              name={facts.director.name}
              role={facts.director.role}
              roles={facts.director.roles}
              diploma={{
                title: facts.director.diploma,
                detail: `${facts.director.diplomaInstitution}, ${facts.director.diplomaYear}`,
              }}
            />
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              id="director-heading"
              tone="dark"
              eyebrow={home.director.eyebrow}
              title={home.director.title}
            />
            <div className="mt-8 space-y-4 text-lead text-steel-300">
              {home.director.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ButtonLink href={home.director.cta.href} variant="secondary" arrow className="mt-8">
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
