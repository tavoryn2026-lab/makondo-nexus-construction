import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeatureGridProps {
  items: FeatureItem[];
  tone?: "light" | "dark";
  /** Show 01, 02... numbers above each item. */
  numbered?: boolean;
  columns?: 2 | 3 | 4 | 5;
  className?: string;
}

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
} as const;

/** Grid of short titled statements: principles, values, commitments. */
export function FeatureGrid({
  items,
  tone = "light",
  numbered = true,
  columns = 4,
  className,
}: FeatureGridProps) {
  return (
    <ul
      className={cn(
        "grid gap-px",
        columnClasses[columns],
        tone === "dark" ? "bg-white/10" : "bg-concrete-200",
        className,
      )}
    >
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          delay={(index % 4) as 0 | 1 | 2 | 3}
          className={cn(
            "card-beam relative flex flex-col p-6 sm:p-8",
            tone === "dark" ? "bg-charcoal-950" : "bg-white",
          )}
        >
          {numbered ? (
            <span
              aria-hidden="true"
              className={cn(
                "font-mono text-xs tracking-widest",
                tone === "dark" ? "text-blue-400" : "text-blue-700",
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <h3 className={cn("mt-4 text-h3 font-semibold", tone === "dark" && "text-white")}>
            {item.title}
          </h3>
          <p className={cn("mt-3", tone === "dark" ? "text-steel-300" : "text-charcoal-600")}>
            {item.description}
          </p>
        </Reveal>
      ))}
    </ul>
  );
}
