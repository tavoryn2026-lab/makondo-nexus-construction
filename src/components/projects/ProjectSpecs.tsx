import { Calendar, MapPin, Ruler, Wallet } from "lucide-react";
import Link from "next/link";
import { sectorLabels } from "@/content/projects";
import { getService } from "@/content/services";
import { formatNumber, formatZAR } from "@/lib/format";
import type { Project } from "@/types/content";

/** Key facts for a case study. Every figure is fictional and says so. */
export function ProjectSpecs({ project }: { project: Project }) {
  const { specs, location } = project;
  const rows = [
    { icon: MapPin, label: "Location", value: `${location.town}, ${location.province}` },
    ...(specs.areaM2
      ? [{ icon: Ruler, label: "Area", value: `${formatNumber(specs.areaM2)} m²` }]
      : []),
    { icon: Wallet, label: "Indicative budget", value: formatZAR(specs.budgetZAR) },
    {
      icon: Calendar,
      label: "Duration",
      value: `${specs.durationMonths} ${specs.durationMonths === 1 ? "month" : "months"}`,
    },
  ];
  return (
    <div className="border border-concrete-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-concrete-200 px-6 py-4">
        <h2 className="font-mono text-xs tracking-widest uppercase">Project facts</h2>
        <span className="font-mono text-xs tracking-widest text-orange-700 uppercase">
          {sectorLabels[project.sector]}
        </span>
      </div>
      <dl className="divide-y divide-concrete-200">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="relative py-4 pr-6 pl-15">
            <dt className="text-sm text-charcoal-600">
              <Icon aria-hidden="true" className="absolute top-4.5 left-6 size-5 text-orange-700" />
              {label}
            </dt>
            <dd className="mt-0.5 font-semibold">{value}</dd>
          </div>
        ))}
        <div className="px-6 py-4">
          <dt className="text-sm text-charcoal-600">Services involved</dt>
          <dd>
            <ul className="mt-2 space-y-1">
              {specs.services.map((slug) => {
                const service = getService(slug);
                return service ? (
                  <li key={slug}>
                    <Link
                      href={`/services#${slug}`}
                      className="inline-flex min-h-8 items-center font-semibold underline decoration-charcoal-950/30 underline-offset-4 hover:text-orange-700 hover:decoration-orange-700"
                    >
                      {service.title}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </dd>
        </div>
      </dl>
      <p className="border-t border-concrete-200 bg-concrete-50 px-6 py-4 text-xs text-charcoal-600">
        All figures are fictional and shown for demonstration only. Budgets are in South African
        rand (ZAR).
      </p>
    </div>
  );
}
