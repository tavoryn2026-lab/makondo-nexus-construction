import { Container } from "@/components/ui/Container";

interface Stat {
  value: string;
  label: string;
}

/**
 * Large-figure band under the home hero. Every figure comes from the
 * verified facts (see src/content/home.ts); nothing here is a performance
 * claim. A construction-stripe edge marks it off from the hero.
 */
export function StatsBand({ stats, label }: { stats: Stat[]; label: string }) {
  return (
    <section aria-label={label} className="relative bg-charcoal-900 text-white">
      <div aria-hidden="true" className="h-2 hazard-stripes" />
      <Container>
        <dl className="grid grid-cols-2 divide-white/10 lg:grid-cols-4 lg:divide-x">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-2 px-2 py-8 sm:px-6 lg:py-10"
            >
              <dt className="text-sm text-steel-300">{stat.label}</dt>
              <dd className="font-display text-[clamp(1.375rem,0.8rem+2.4vw,3rem)] leading-none font-extrabold [overflow-wrap:anywhere] font-stretch-expanded">
                <span className="text-gradient-nexus">{stat.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
