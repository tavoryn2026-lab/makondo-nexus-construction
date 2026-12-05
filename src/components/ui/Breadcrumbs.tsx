import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface Crumb {
  label: string;
  /** Omit for the current page. */
  href?: string;
}

/** Breadcrumb trail; the last item is the current page. */
export function Breadcrumbs({
  items,
  tone = "light",
  className,
}: {
  items: Crumb[];
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1 text-sm",
          tone === "dark" ? "text-steel-300" : "text-charcoal-600",
        )}
      >
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 ? <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" /> : null}
            {item.href ? (
              <Link
                href={item.href}
                className="inline-flex min-h-8 items-center underline-offset-4 transition-colors duration-200 hover:text-orange-500 hover:underline focus-visible:text-orange-500 focus-visible:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={tone === "dark" ? "text-white" : "text-charcoal-950"}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
