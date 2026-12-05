"use client";

import { addTransitionType, startTransition, useState, ViewTransition } from "react";
import { sectorLabels } from "@/content/projects";
import { cn } from "@/lib/cn";
import type { Project, ProjectSector } from "@/types/content";
import { ProjectCard } from "./ProjectCard";
import { FILTER_TRANSITION } from "./transitions";

type Filter = ProjectSector | "all";

/**
 * Filterable project grid. Filter buttons use aria-pressed, and a polite live
 * region announces how many projects are shown. Without JavaScript every
 * project is listed and the buttons simply do nothing.
 *
 * Changing the filter is a React transition tagged "project-filter": where
 * the View Transitions API is available, cards that leave fade out, the rest
 * slide to their new places and new ones fade in. Elsewhere, and under
 * reduced motion, the list simply updates.
 */
export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const sectors = Object.keys(sectorLabels) as ProjectSector[];
  const options: { value: Filter; label: string; count: number }[] = [
    { value: "all", label: "All projects", count: projects.length },
    ...sectors.map((sector) => ({
      value: sector,
      label: sectorLabels[sector],
      count: projects.filter((project) => project.sector === sector).length,
    })),
  ];
  const visible = filter === "all" ? projects : projects.filter((p) => p.sector === filter);

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-concrete-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter projects by sector" className="flex flex-wrap gap-2">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filter === option.value}
              onClick={() =>
                startTransition(() => {
                  addTransitionType(FILTER_TRANSITION);
                  setFilter(option.value);
                })
              }
              className={cn(
                "inline-flex min-h-11 items-center gap-2 border px-4 text-sm font-semibold transition-colors",
                filter === option.value
                  ? "border-charcoal-950 bg-charcoal-950 text-white"
                  : "border-charcoal-950/25 text-charcoal-950 hover:border-charcoal-950",
              )}
            >
              {option.label}
              <span
                className={cn(
                  "font-mono text-xs",
                  filter === option.value ? "text-orange-500" : "text-charcoal-600",
                )}
              >
                ({option.count})
              </span>
            </button>
          ))}
        </div>
        <p
          aria-live="polite"
          className="font-mono text-xs tracking-widest text-charcoal-600 uppercase"
        >
          Showing {visible.length} of {projects.length} fictional projects
        </p>
      </div>
      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ViewTransition
            key={project.slug}
            enter={{ [FILTER_TRANSITION]: "auto", default: "none" }}
            exit={{ [FILTER_TRANSITION]: "auto", default: "none" }}
            update={{ [FILTER_TRANSITION]: "auto", default: "none" }}
            default="none"
          >
            <li>
              <ProjectCard project={project} headingLevel="h2" />
            </li>
          </ViewTransition>
        ))}
      </ul>
    </div>
  );
}
