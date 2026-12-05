import { CtaBand } from "@/components/sections/CtaBand";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { PageHero } from "@/components/sections/PageHero";
import { DirectorCard } from "@/components/sections/DirectorCard";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/about";
import { buildMetadata } from "@/lib/seo";
import { GraduationCap } from "lucide-react";
import Image from "next/image";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Meet Proud Makondo, director of Makondo Nexus: civil engineering site experience applied to construction tender pricing and business records.",
  path: "/about",
  shareImage: { label: "About", title: about.hero.title },
});

export default function AboutPage() {
  const { director } = about;
  return (
    <main id="main">
      <PageHero {...about.hero} />

      <Section tone="white" aria-labelledby="director-heading">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {director.photo ? (
              <figure>
                <Image
                  src={director.photo.src}
                  alt={director.photo.alt}
                  width={director.photo.width}
                  height={director.photo.height}
                  sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
                  className="h-auto w-full border border-concrete-200"
                />
                <figcaption className="mt-3 text-sm text-charcoal-600">
                  {director.name} · {director.role}
                </figcaption>
              </figure>
            ) : (
              <DirectorCard
                name={director.name}
                role={director.role}
                roles={director.siteRoles}
                diploma={director.education[0]}
              />
            )}
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>{director.eyebrow}</Eyebrow>
            <h2 id="director-heading" className="mt-4 text-h1 font-bold">
              {director.name}
            </h2>
            <p className="mt-3 text-lead font-semibold">{director.title}</p>
            <div className="mt-6 space-y-4 text-charcoal-600">
              {director.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mt-10 font-mono text-xs tracking-widest uppercase">
              Education and current studies
            </h3>
            <ul className="mt-4 grid gap-px border border-concrete-200 bg-concrete-200 sm:grid-cols-2">
              {director.education.map((item) => (
                <li key={item.title} className="flex gap-3 bg-white p-5">
                  <GraduationCap aria-hidden="true" className="size-5 shrink-0 text-blue-700" />
                  <span>
                    <span className="block font-semibold">{item.title}</span>
                    <span className="text-sm text-charcoal-600">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l-4 border-green-500 bg-concrete-50 p-4 text-sm text-charcoal-600">
              {director.note}
            </p>
          </div>
        </div>
      </Section>

      <Section aria-labelledby="company-heading">
        <SectionHeading
          id="company-heading"
          eyebrow={about.company.eyebrow}
          title={about.company.title}
        />
        <FeatureGrid
          items={about.company.items}
          numbered={false}
          className="mt-12 border border-concrete-200"
        />
      </Section>

      <Section tone="dark" aria-labelledby="how-heading">
        <SectionHeading
          id="how-heading"
          tone="dark"
          eyebrow={about.howWeWork.eyebrow}
          title={about.howWeWork.title}
        />
        <FeatureGrid
          tone="dark"
          items={about.howWeWork.items}
          className="mt-12 border border-white/10"
        />
      </Section>

      <CtaBand content={about.cta} />
    </main>
  );
}
