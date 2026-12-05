import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { IntroSplit } from "@/components/sections/IntroSplit";
import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { MapPin } from "lucide-react";

export const metadata = buildMetadata({
  title: "About",
  description:
    "About Makondo Nexus Construction, a fictional South African building and civil engineering contractor: mission, vision, values and commitments to safety and quality.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero {...about.hero} />

      <Section tone="white" aria-labelledby="overview-heading">
        <IntroSplit
          eyebrow={about.overview.eyebrow}
          title={about.overview.title}
          titleId="overview-heading"
          body={about.overview.body}
          image={about.overview.image}
        />
      </Section>

      <Section tone="dark" aria-labelledby="purpose-heading">
        <h2 id="purpose-heading" className="sr-only">
          Mission and vision
        </h2>
        <div className="grid gap-px bg-white/10 md:grid-cols-2">
          {[about.mission, about.vision].map((item) => (
            <div key={item.title} className="bg-charcoal-950 p-8 sm:p-12">
              <h3 className="font-mono text-eyebrow tracking-[0.2em] text-orange-500 uppercase">
                {item.title}
              </h3>
              <p className="mt-6 font-display text-h3 leading-snug font-semibold text-white">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section aria-labelledby="values-heading">
        <SectionHeading
          id="values-heading"
          eyebrow={about.values.eyebrow}
          title={about.values.title}
          intro={about.values.intro}
        />
        <FeatureGrid
          items={about.values.items}
          columns={5}
          className="mt-12 border border-concrete-200"
        />
      </Section>

      <Section tone="white" aria-labelledby="commitments-heading">
        <SectionHeading
          id="commitments-heading"
          eyebrow={about.commitments.eyebrow}
          title={about.commitments.title}
          intro={about.commitments.intro}
        />
        <FeatureGrid
          items={about.commitments.items}
          columns={4}
          className="mt-12 border border-concrete-200"
        />
      </Section>

      <Section aria-labelledby="areas-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <SectionHeading
            id="areas-heading"
            eyebrow={about.areas.eyebrow}
            title={about.areas.title}
            intro={about.areas.intro}
            className="lg:col-span-6"
          />
          <div className="lg:col-span-6">
            <Badge variant="placeholder">Placeholder service areas</Badge>
            <ul className="mt-4 grid gap-px border border-concrete-200 bg-concrete-200 sm:grid-cols-3">
              {site.serviceAreas.map((area) => (
                <li key={area} className="flex items-center gap-3 bg-white p-5 font-semibold">
                  <MapPin aria-hidden="true" className="size-5 shrink-0 text-orange-700" />
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand content={about.cta} />
    </main>
  );
}
