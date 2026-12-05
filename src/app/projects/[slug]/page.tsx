import { Check } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/CtaBand";
import { FictionalNotice } from "@/components/projects/FictionalNotice";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Lightbox } from "@/components/projects/Lightbox";
import { LightboxLink } from "@/components/projects/LightboxLink";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { projectImageName } from "@/components/projects/transitions";
import { ProjectSpecs } from "@/components/projects/ProjectSpecs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProject, projects, projectsPage, sectorLabels } from "@/content/projects";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

/** Every case study is prerendered at build time. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return buildMetadata({ title: "Project not found", path: `/projects/${slug}` });
  return buildMetadata({
    title: `${project.title} (fictional project)`,
    description: `Fictional project: ${project.summary}`,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  // Unknown slugs get the site's 404 page.
  if (!project) notFound();

  const related = projects
    .filter((other) => other.slug !== project.slug)
    .sort((a, b) => Number(b.sector === project.sector) - Number(a.sector === project.sector))
    .slice(0, 3);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${site.url}/projects` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${site.url}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <main id="main">
      <JsonLd data={breadcrumbJsonLd} />
      <section className="bg-charcoal-950 blueprint-grid text-white">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs
            tone="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Projects", href: "/projects" },
              { label: project.title },
            ]}
          />
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Badge variant="fictional" />
            <Eyebrow tone="dark">{sectorLabels[project.sector]} project</Eyebrow>
          </div>
          <h1 className="mt-5 max-w-4xl text-h1 font-bold text-balance">{project.title}</h1>
          <p className="mt-6 max-w-3xl text-lead text-steel-300">{project.summary}</p>
        </Container>
      </section>

      <Section spacing="sm" aria-label="Project overview">
        <FictionalNotice>{projectsPage.notice}</FictionalNotice>
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Same view-transition name as the project's card image, so
                the card image morphs into this cover when the case study is
                opened from a card. */}
            <LightboxLink image={project.coverImage} index={0}>
              <ViewTransition name={projectImageName(project.slug)} share="morph" default="none">
                <Image
                  src={project.coverImage.src}
                  alt={project.coverImage.alt}
                  width={project.coverImage.width}
                  height={project.coverImage.height}
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1280px) 820px, (min-width: 1024px) 66vw, 100vw"
                  className="h-auto w-full border border-concrete-200"
                />
              </ViewTransition>
            </LightboxLink>
            <Reveal className="mt-12">
              <h2 className="text-h2 font-bold">The brief</h2>
              <p className="mt-4 text-lead text-charcoal-600">{project.brief}</p>
            </Reveal>
            <Reveal className="mt-12">
              <h2 className="text-h2 font-bold">The approach</h2>
              <ul className="mt-6 space-y-4">
                {project.solution.map((step) => (
                  <li key={step} className="flex gap-4">
                    <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-orange-700" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            {project.gallery.length > 0 ? (
              <div className="mt-12">
                <h2 className="text-h2 font-bold">Gallery</h2>
                <div className="mt-6">
                  <ProjectGallery images={project.gallery} startIndex={1} />
                </div>
              </div>
            ) : null}
          </div>
          <aside aria-label="Project facts" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <ProjectSpecs project={project} />
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="white" aria-labelledby="related-heading">
        <SectionHeading
          id="related-heading"
          eyebrow="More projects"
          title="Other fictional projects"
        />
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((other) => (
            <li key={other.slug}>
              <ProjectCard project={other} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand content={projectsPage.cta} />
      <Lightbox images={[project.coverImage, ...project.gallery]} />
    </main>
  );
}
