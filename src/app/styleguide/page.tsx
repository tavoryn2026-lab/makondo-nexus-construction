import { budgetBands } from "@/content/forms";
import { formatBudgetBand, formatZAR, formatZARCompact } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Design tokens",
  description: "Internal reference for the Makondo Nexus design system.",
  path: "/styleguide",
  noIndex: true,
});

const swatches = [
  {
    name: "charcoal-950",
    className: "bg-charcoal-950",
    hex: "#1A1B1E",
    use: "Dark background, text on light",
  },
  { name: "charcoal-800", className: "bg-charcoal-800", hex: "#26282C", use: "Cards on dark" },
  { name: "concrete-50", className: "bg-concrete-50", hex: "#F7F6F3", use: "Light background" },
  { name: "steel-400", className: "bg-steel-400", hex: "#A8A9AD", use: "Secondary text on dark" },
  { name: "orange-500", className: "bg-orange-500", hex: "#F26B1D", use: "Actions and accents" },
  { name: "orange-700", className: "bg-orange-700", hex: "#C2410C", use: "Orange text on light" },
] as const;

const typeScale = [
  {
    token: "text-display",
    className: "font-display text-display font-expanded font-extrabold uppercase",
    sample: "Built to last",
  },
  {
    token: "text-h1",
    className: "font-display text-h1 font-bold",
    sample: "Residential and commercial construction",
  },
  { token: "text-h2", className: "font-display text-h2 font-bold", sample: "Our services" },
  {
    token: "text-h3",
    className: "font-display text-h3 font-semibold",
    sample: "Renovations and extensions",
  },
  {
    token: "text-lead",
    className: "text-lead",
    sample: "Clear programmes, honest costing and careful workmanship.",
  },
  {
    token: "text-base",
    className: "text-base",
    sample: "Body copy in Inter at 16 px with a 1.6 line height for comfortable reading.",
  },
  {
    token: "text-eyebrow (mono)",
    className: "font-mono text-eyebrow uppercase tracking-[0.2em]",
    sample: "Step 01 · Site assessment",
  },
] as const;

export default function StyleguidePage() {
  return (
    <main id="main" className="mx-auto w-full max-w-site flex-1 px-6 py-16 sm:px-10">
      <p className="font-mono text-eyebrow tracking-[0.2em] text-orange-700 uppercase">
        Internal reference
      </p>
      <h1 className="mt-3 text-h1 font-bold">Design tokens</h1>
      <p className="mt-4 max-w-2xl text-lead text-charcoal-600">
        Colours, type and formatting defined in <code>globals.css</code> and{" "}
        <code>src/lib/format.ts</code>. This page is excluded from search engines.
      </p>

      <section aria-labelledby="colours" className="mt-16">
        <h2 id="colours" className="text-h2 font-bold">
          Colour
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((s) => (
            <li key={s.name} className="border border-concrete-200 bg-white">
              <div className={`${s.className} h-24 border-b border-concrete-200`} />
              <div className="p-4">
                <p className="font-mono text-sm font-medium">{s.name}</p>
                <p className="font-mono text-sm text-charcoal-600">{s.hex}</p>
                <p className="mt-1 text-sm">{s.use}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-4 bg-charcoal-950 p-6">
          <span className="inline-flex min-h-11 items-center bg-orange-500 px-6 font-semibold text-charcoal-950">
            Primary button (charcoal on orange, 5.7:1)
          </span>
          <span className="inline-flex min-h-11 items-center border border-white/40 px-6 font-semibold text-white">
            Secondary button
          </span>
        </div>
      </section>

      <section aria-labelledby="type" className="mt-16">
        <h2 id="type" className="text-h2 font-bold">
          Typography
        </h2>
        <dl className="mt-8 divide-y divide-concrete-200 border-y border-concrete-200">
          {typeScale.map((t) => (
            <div key={t.token} className="grid gap-2 py-6 md:grid-cols-[12rem_1fr]">
              <dt className="font-mono text-sm text-charcoal-600">{t.token}</dt>
              <dd className={t.className}>{t.sample}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="money" className="mt-16">
        <h2 id="money" className="text-h2 font-bold">
          Rand formatting
        </h2>
        <ul className="mt-6 space-y-2 font-mono text-sm">
          <li>formatZAR(2500000) → {formatZAR(2_500_000)}</li>
          <li>formatZARCompact(12400000) → {formatZARCompact(12_400_000)}</li>
          {budgetBands.map((band) => (
            <li key={band.value}>
              {band.value} → {formatBudgetBand(band)}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
