import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { FictionalNotice } from "@/components/projects/FictionalNotice";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";
import { Section } from "@/components/ui/Section";
import { projects, projectsPage } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Projects",
  description:
    "Fictional demonstration projects showing how Makondo Nexus Construction would present residential, commercial and civil work. None of these projects are real.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main">
      <PageHero {...projectsPage.hero} />
      <Section aria-label="Project portfolio">
        <FictionalNotice className="mb-12">{projectsPage.notice}</FictionalNotice>
        <ProjectBrowser projects={projects} />
      </Section>
      <CtaBand content={projectsPage.cta} />
    </main>
  );
}
