import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, servicesPage } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Residential and commercial construction, renovations and extensions, civil and structural works, project management and design-and-build coordination in South Africa.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main id="main">
      <PageHero {...servicesPage.hero}>
        <nav aria-label="Services on this page">
          <ul className="grid gap-2 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.slug}>
                <a
                  href={`#${service.slug}`}
                  className="flex min-h-11 items-center gap-3 border border-white/15 px-4 py-2 text-sm text-steel-300 transition-colors hover:border-orange-500 hover:text-white"
                >
                  <ServiceIcon name={service.icon} className="size-4 shrink-0 text-orange-500" />
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Section aria-label="Service details">
        {services.map((service, index) => (
          <ServiceDetail key={service.slug} service={service} index={index} />
        ))}
      </Section>

      <Section tone="white" aria-labelledby="faq-heading">
        <div className="grid gap-10 lg:grid-cols-12">
          <SectionHeading
            id="faq-heading"
            eyebrow={servicesPage.faq.eyebrow}
            title={servicesPage.faq.title}
            className="lg:col-span-4"
          />
          <Accordion
            name="services-faq"
            className="lg:col-span-8"
            items={servicesPage.faq.items.map((item, index) => ({
              id: `faq-${index + 1}`,
              title: item.question,
              content: <p>{item.answer}</p>,
            }))}
          />
        </div>
      </Section>

      <CtaBand content={servicesPage.cta} />
    </main>
  );
}
