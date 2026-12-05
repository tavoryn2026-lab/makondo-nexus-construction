import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Badge } from "@/components/ui/Badge";
import { sectorLabels } from "@/content/projects";
import type { Project } from "@/types/content";
import { FILTER_TRANSITION, projectImageName } from "./transitions";

/**
 * Portfolio card. The "Fictional demonstration" badge is always shown and is
 * never animated. Hover effects also apply on keyboard focus.
 *
 * The image is a named view transition: opening the case study morphs it into
 * the cover image, and it moves with its card when the filter changes. It
 * does not animate during unrelated navigations.
 */
export function ProjectCard({
  project,
  headingLevel = "h3",
}: {
  project: Project;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col border border-concrete-200 bg-white transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgb(26_27_30/0.45)] has-[a:focus-visible]:shadow-[0_24px_48px_-24px_rgb(26_27_30/0.45)]">
      <div className="relative overflow-hidden">
        <ViewTransition
          name={projectImageName(project.slug)}
          share="morph"
          update={{ [FILTER_TRANSITION]: "auto", default: "none" }}
          enter={{ [FILTER_TRANSITION]: "auto", default: "none" }}
          exit={{ [FILTER_TRANSITION]: "auto", default: "none" }}
          default="none"
        >
          <Image
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={project.coverImage.width}
            height={project.coverImage.height}
            sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
            className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] group-has-[a:focus-visible]:scale-[1.03]"
          />
        </ViewTransition>
        <Badge variant="fictional" className="absolute top-3 left-3" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-widest text-charcoal-600 uppercase">
          <span className="text-orange-700">{sectorLabels[project.sector]}</span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-3.5" />
            {project.location.town}, {project.location.province}
          </span>
        </p>
        <Heading className="mt-3 text-h3 font-semibold">
          {/* The whole card is clickable through this link's stretched overlay. */}
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-200 group-hover:text-orange-700 after:absolute after:inset-0 focus-visible:text-orange-700 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-orange-500"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="mt-3 flex-1 text-sm text-charcoal-600">{project.summary}</p>
        <span
          aria-hidden="true"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 group-hover:text-orange-700 group-has-[a:focus-visible]:text-orange-700"
        >
          View case study
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-has-[a:focus-visible]:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
