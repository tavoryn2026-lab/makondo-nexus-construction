import { CircleAlert } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

/**
 * Prominent notice that the projects shown are fictional. Used on the
 * projects list, every case study and the home page's featured projects.
 */
export function FictionalNotice({ children, className }: { children: string; className?: string }) {
  return (
    <aside
      aria-label="Fictional projects notice"
      className={cn(
        "flex flex-col gap-3 border border-l-4 border-orange-500 bg-charcoal-950 p-5 text-white sm:flex-row sm:items-start sm:gap-4",
        className,
      )}
    >
      <CircleAlert aria-hidden="true" className="size-6 shrink-0 text-orange-500" />
      <div>
        <Badge variant="fictional" />
        <p className="mt-2 text-sm leading-relaxed text-steel-300">{children}</p>
      </div>
    </aside>
  );
}
