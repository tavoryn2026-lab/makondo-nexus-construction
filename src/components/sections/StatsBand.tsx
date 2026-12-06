import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

interface Stat {
  value: string;
  label: string;
}

/**
 * Key-figure strip under the home hero, as a glass instrument panel. Every
 * figure comes from the verified facts (see src/content/home.ts); nothing
 * here is a performance claim.
 */
export function StatsBand({ stats, label }: { stats: Stat[]; label: string }) {
  return (
    <section aria-label={label} className="relative bg-charcoal-950 text-white">
      <Container className="relative -mt-px py-10 sm:py-14">
        <dl className="grid grid-cols-2 overflow-hidden rounded-xl glass lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative flex flex-col-reverse gap-3 border-white/10 px-5 py-7 sm:px-8 sm:py-9 lg:[&:not(:first-child)]:border-l [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0"
            >
              <dt className="text-sm text-steel-300">{stat.label}</dt>
              <dd
                className={cn(
                  "font-display leading-none font-extrabold [overflow-wrap:anywhere]",
                  // A word (such as "Nationwide") is set narrower so it never breaks mid-word.
                  stat.value.length > 6
                    ? "text-[clamp(1.125rem,0.7rem+1.3vw,1.875rem)]"
                    : "text-[clamp(1.375rem,0.9rem+1.8vw,2.375rem)] sm:font-stretch-expanded",
                )}
              >
                <span className="text-gradient-nexus">{stat.value}</span>
              </dd>
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 font-mono text-[0.625rem] tracking-[0.2em] text-steel-500"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
