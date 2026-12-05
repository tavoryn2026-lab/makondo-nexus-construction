import type { ReactNode } from "react";
import { Folder, FileText } from "lucide-react";
import { cn } from "@/lib/cn";
import { sampleFolders, sampleTrackers } from "@/content/sample-visuals";

export type DeliverableKind = "folders" | "workbook" | "guide" | "feedback";

/**
 * Small decorative drawings of each business records deliverable: a folder
 * tree, workbook tabs, a guide page and a feedback timeline. Sample labels
 * only; hidden from assistive technology because the card text says it all.
 */
export function DeliverableVisual({
  kind,
  className,
}: {
  kind: DeliverableKind;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative h-44 overflow-hidden rounded-lg border border-white/10 bg-charcoal-950/80 p-4 select-none",
        className,
      )}
    >
      <div className="absolute inset-0 arch-grid opacity-60" />
      <div className="relative h-full">{visuals[kind]}</div>
    </div>
  );
}

const visuals: Record<DeliverableKind, ReactNode> = {
  folders: (
    <ul className="space-y-1.5 font-mono text-[0.6875rem] text-steel-300">
      {sampleFolders.slice(0, 7).map((folder) => (
        <li
          key={folder.name}
          className="flex items-center gap-2"
          style={{ paddingLeft: `${folder.depth * 1.25}rem` }}
        >
          {folder.name.includes(".") ? (
            <FileText className="size-3.5 text-steel-400" />
          ) : (
            <Folder className={cn("size-3.5", folder.depth ? "text-steel-400" : "text-lime-400")} />
          )}
          {folder.name}
        </li>
      ))}
    </ul>
  ),
  workbook: (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap gap-1">
        {sampleTrackers.map((tab, i) => (
          <span
            key={tab.name}
            className={cn(
              "rounded-sm px-2 py-1 font-mono text-[0.625rem]",
              i === 0 ? "bg-lime-400 text-charcoal-950" : "bg-white/8 text-steel-300",
            )}
          >
            {tab.name}
          </span>
        ))}
      </div>
      <div className="mt-3 grid flex-1 grid-cols-4 gap-px overflow-hidden rounded-sm bg-white/10">
        {Array.from({ length: 16 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "bg-charcoal-900",
              i < 4 && "bg-charcoal-700",
              i === 6 && "bg-lime-400/20",
              i === 13 && "bg-amber-400/20",
            )}
          />
        ))}
      </div>
    </div>
  ),
  guide: (
    <div className="mx-auto flex h-full max-w-[11rem] flex-col gap-2 rounded-sm border border-white/15 bg-charcoal-800 p-3 shadow-[8px_8px_0_-1px_rgb(255_255_255/0.05)]">
      <span className="font-mono text-[0.625rem] tracking-widest text-lime-400 uppercase">
        Written handover
      </span>
      <span className="h-1.5 w-3/4 rounded-full bg-white/25" />
      {[92, 80, 88, 64, 84, 70].map((w, i) => (
        <span key={i} className="h-1 rounded-full bg-white/10" style={{ width: `${w}%` }} />
      ))}
      <span className="mt-auto flex gap-1">
        <span className="h-4 w-8 rounded-sm bg-lime-400/25" />
        <span className="h-4 w-12 rounded-sm bg-white/10" />
      </span>
    </div>
  ),
  feedback: (
    <div className="flex h-full flex-col justify-center gap-4">
      <div className="relative flex items-center justify-between">
        <span className="absolute inset-x-2 top-1/2 h-px bg-white/15" />
        <span className="absolute top-1/2 left-2 h-px w-1/2 bg-lime-400" />
        {["Handover", "Comments", "Revised"].map((step, i) => (
          <span
            key={step}
            className={cn(
              "relative grid size-6 place-items-center rounded-full border font-mono text-[0.625rem]",
              i < 2
                ? "border-lime-400 bg-charcoal-950 text-lime-400"
                : "border-white/25 bg-charcoal-950 text-steel-400",
            )}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <div className="flex justify-between font-mono text-[0.625rem] tracking-wider text-steel-400 uppercase">
        <span>Handover</span>
        <span>One round</span>
        <span>Revised</span>
      </div>
    </div>
  ),
};
