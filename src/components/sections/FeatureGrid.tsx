import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeatureGridProps {
  items: FeatureItem[];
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
export function FeatureGrid({ items, numbered = true, columns = 4, className }: FeatureGridProps) {
  return (
    <ul className={cn("grid gap-4", columnClasses[columns], className)}>
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          delay={(index % 4) as 0 | 1 | 2 | 3}
          className={cn(
            "card-beam relative flex flex-col overflow-hidden rounded-xl glass p-6 transition-[border-color,transform] duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-white/20 sm:p-8",
          )}
        >
          {numbered ? (
            <span aria-hidden="true" className="font-mono text-xs tracking-widest text-lime-400">
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <h3 className={cn("text-h3 font-semibold text-white", numbered && "mt-4")}>
            {item.title}
          </h3>
          <p className="mt-3 text-steel-300">{item.description}</p>
        </Reveal>
      ))}
    </ul>
  );
}
