import { AudienceSplit } from "@/components/sections/AudienceSplit";
import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { IntroSplit } from "@/components/sections/IntroSplit";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { ProcessTeaser } from "@/components/process/ProcessTeaser";
import { FictionalNotice } from "@/components/projects/FictionalNotice";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/content/home";
import { processSteps } from "@/content/process";
import { featuredProjects, projectsPage } from "@/content/projects";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ path: "/" });

/**
 * Organization structured data. It states plainly that the company is
 * fictional and deliberately includes no address, phone, ratings or reviews.
 */
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.disclaimer,
  slogan: site.tagline,
  areaServed: { "@type": "Country", name: "South Africa" },
};

export default function HomePage() {
  const { hero } = home;
  return (
    <main id="main">
      <JsonLd data={organizationJsonLd} />
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        intro={hero.intro}
        image={hero.image}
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
        <p className="mt-8 flex flex-wrap items-center gap-3 text-sm text-steel-400">
          <Badge variant="fictional" />
          {site.demoNotice}
        </p>
      </PageHero>

      <Section tone="white" aria-labelledby="intro-heading">
        <IntroSplit
          eyebrow={home.intro.eyebrow}
          title={home.intro.title}
          titleId="intro-heading"
          body={home.intro.body}
          image={home.intro.image}
          cta={home.intro.cta}
        />
      </Section>

      <Section aria-labelledby="audiences-heading">
        <h2 id="audiences-heading" className="sr-only">
          Who we work with
        </h2>
        <AudienceSplit panels={home.audiences} />
      </Section>

      <Section tone="white" aria-labelledby="services-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="services-heading" {...home.services} />
          <ButtonLink href="/services" variant="outline" arrow className="self-start md:self-auto">
            View all services
          </ButtonLink>
        </div>
        <div className="mt-12">
          <ServicesGrid services={services} />
        </div>
      </Section>

      <Section aria-labelledby="projects-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="projects-heading" {...home.projects} />
          <ButtonLink href="/projects" variant="outline" arrow className="self-start md:self-auto">
            View all projects
          </ButtonLink>
        </div>
        <FictionalNotice className="mt-10">{projectsPage.notice}</FictionalNotice>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="dark" aria-labelledby="process-heading">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="process-heading" tone="dark" {...home.process} />
          <ButtonLink href="/process" variant="secondary" arrow className="self-start md:self-auto">
            View our process
          </ButtonLink>
        </div>
        <div className="mt-12">
          <ProcessTeaser steps={processSteps} />
        </div>
      </Section>

      <Section tone="white" aria-labelledby="principles-heading">
        <SectionHeading
          id="principles-heading"
          eyebrow={home.principles.eyebrow}
          title={home.principles.title}
          intro={home.principles.intro}
        />
        <FeatureGrid items={home.principles.items} className="mt-12 border border-concrete-200" />
      </Section>

      <CtaBand content={home.cta} />
    </main>
  );
}
