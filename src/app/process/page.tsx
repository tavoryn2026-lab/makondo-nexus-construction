import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processPage, processSteps } from "@/content/process";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Process",
  description:
    "How a construction project comes together, in eight clear stages: consultation, site assessment, design, costing, approvals, construction, handover and aftercare.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <main id="main">
      <PageHero {...processPage.hero}>
        <ol className="flex flex-wrap gap-2" aria-label="Stages">
          {processSteps.map((step) => (
            <li key={step.number}>
              <a
                href={`#stage-${step.number}`}
                className="inline-flex min-h-10 items-center gap-2 border border-white/15 px-3 text-sm text-steel-300 transition-colors hover:border-orange-500 hover:text-white"
              >
                <span aria-hidden="true" className="font-mono text-xs text-orange-500">
                  {String(step.number).padStart(2, "0")}
                </span>
                {step.title}
              </a>
            </li>
          ))}
        </ol>
      </PageHero>

      <Section aria-label="Project stages">
        <ProcessTimeline steps={processSteps} />
      </Section>

      <Section tone="dark" aria-labelledby="communication-heading">
        <SectionHeading
          id="communication-heading"
          tone="dark"
          eyebrow={processPage.communication.eyebrow}
          title={processPage.communication.title}
          intro={processPage.communication.intro}
        />
        <FeatureGrid
          tone="dark"
          items={processPage.communication.items}
          columns={4}
          className="mt-12 border border-white/10"
        />
      </Section>

      <CtaBand content={processPage.cta} />
    </main>
  );
}
