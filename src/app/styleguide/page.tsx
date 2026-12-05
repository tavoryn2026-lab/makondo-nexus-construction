import { Wordmark } from "@/components/brand/Wordmark";
import {
  Accordion,
  Badge,
  Button,
  ButtonLink,
  Reveal,
  Section,
  SectionHeading,
  TextLink,
} from "@/components/ui";
import { budgetBands } from "@/content/forms";
import { formatBudgetBand, formatZAR, formatZARCompact } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Design system",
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
    className: "font-display text-display font-stretch-expanded font-extrabold uppercase",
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

const spacing = [
  { token: "Section sm", value: "48 / 64 px" },
  { token: "Section md", value: "64 / 96 px" },
  { token: "Section lg", value: "80 / 128 px" },
  { token: "Container", value: "max 1280 px, gutters 20 / 32 / 40 px" },
  { token: "Touch target", value: "min 44 px high" },
] as const;

const sampleFaq = [
  {
    id: "faq-1",
    title: "Do you work on both homes and commercial buildings?",
    content: "Sample answer text. Final FAQ content is written in Phase 3.",
  },
  {
    id: "faq-2",
    title: "Which areas do you cover?",
    content: "Sample answer text. Service areas shown on this site are placeholders.",
  },
];

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 font-mono text-xs tracking-widest text-current/75 uppercase">{children}</p>
  );
}

export default function StyleguidePage() {
  return (
    <main id="main" className="flex-1">
      <Section tone="light" spacing="md">
        <SectionHeading
          as="h1"
          eyebrow="Internal reference"
          title="Design system"
          intro={
            <>
              Tokens live in <code>globals.css</code>; components in <code>src/components</code>.
              This page is excluded from search engines and the sitemap.
            </>
          }
        />
      </Section>

      <Section tone="white" spacing="md" aria-labelledby="brand">
        <SectionHeading
          id="brand"
          eyebrow="Identity"
          title="Text-based logo"
          intro="Placeholder wordmark until a real logo is supplied. Switch to image files in src/config/brand.ts."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="flex min-h-40 items-center justify-center bg-charcoal-950 p-8">
            <Wordmark tone="dark" size="lg" />
          </div>
          <div className="flex min-h-40 items-center justify-center border border-concrete-200 bg-concrete-50 p-8">
            <Wordmark tone="light" size="lg" />
          </div>
        </div>
      </Section>

      <Section tone="light" spacing="md" aria-labelledby="colours">
        <SectionHeading id="colours" eyebrow="Tokens" title="Colour" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((s, i) => (
            <Reveal
              as="li"
              delay={(i % 3) as 0 | 1 | 2}
              key={s.name}
              className="border border-concrete-200 bg-white"
            >
              <div className={`${s.className} h-24 border-b border-concrete-200`} />
              <div className="p-4">
                <p className="font-mono text-sm font-medium">{s.name}</p>
                <p className="font-mono text-sm text-charcoal-600">{s.hex}</p>
                <p className="mt-1 text-sm">{s.use}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="white" spacing="md" aria-labelledby="type">
        <SectionHeading
          id="type"
          eyebrow="Tokens"
          title="Typography"
          intro="Archivo (expanded for display), Inter for body text, IBM Plex Mono for labels. Sizes scale fluidly between 360 and 1280 px."
        />
        <dl className="mt-10 divide-y divide-concrete-200 border-y border-concrete-200">
          {typeScale.map((t) => (
            <div key={t.token} className="grid gap-2 py-6 md:grid-cols-[12rem_1fr]">
              <dt className="font-mono text-sm text-charcoal-600">{t.token}</dt>
              <dd className={t.className}>{t.sample}</dd>
            </div>
          ))}
        </dl>
        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {spacing.map((s) => (
            <div key={s.token} className="border-l-2 border-orange-500 pl-4">
              <dt className="font-mono text-xs tracking-widest text-charcoal-600 uppercase">
                {s.token}
              </dt>
              <dd className="mt-1 text-sm">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="dark" spacing="md" aria-labelledby="actions-dark">
        <SectionHeading
          id="actions-dark"
          tone="dark"
          eyebrow="Components"
          title="Buttons and links on dark"
        />
        <div className="mt-10 space-y-8">
          <div>
            <Label>Button sizes and variants</Label>
            <div className="flex flex-wrap items-center gap-4">
              <ButtonLink href="/styleguide#actions-dark" size="lg" arrow>
                Request a quote
              </ButtonLink>
              <ButtonLink href="/styleguide#actions-dark" arrow>
                Primary, medium
              </ButtonLink>
              <ButtonLink href="/styleguide#actions-dark" variant="secondary" size="lg">
                Secondary
              </ButtonLink>
              <Button disabled>Disabled</Button>
            </div>
          </div>
          <div>
            <Label>Text link</Label>
            <p className="max-w-xl text-steel-300">
              Body copy with an{" "}
              <TextLink tone="dark" href="/styleguide#actions-dark">
                inline text link
              </TextLink>{" "}
              that turns orange on hover.
            </p>
          </div>
          <div>
            <Label>Badges</Label>
            <div className="flex flex-wrap gap-3">
              <Badge variant="fictional" />
              <Badge variant="placeholder" />
              <Badge variant="accent">Commercial</Badge>
              <Badge>Residential</Badge>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="light" spacing="md" aria-labelledby="actions-light">
        <SectionHeading
          id="actions-light"
          eyebrow="Components"
          title="Buttons, links and disclosure on light"
        />
        <div className="mt-10 space-y-8">
          <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="/styleguide#actions-light" size="lg" arrow>
              Discuss your project
            </ButtonLink>
            <ButtonLink href="/styleguide#actions-light" variant="outline" size="lg">
              Outline
            </ButtonLink>
            <ButtonLink href="/styleguide#actions-light" variant="ghost" arrow>
              Ghost link
            </ButtonLink>
          </div>
          <p className="max-w-xl text-charcoal-600">
            Body copy with an <TextLink href="/styleguide#actions-light">inline text link</TextLink>{" "}
            for light backgrounds.
          </p>
          <div className="flex flex-wrap gap-3">
            <Badge variant="fictional" />
            <Badge variant="placeholder" />
            <Badge>Civil</Badge>
          </div>
          <div>
            <Label>Accordion (native details, one open at a time)</Label>
            <Accordion name="styleguide-faq" items={sampleFaq} />
          </div>
        </div>
      </Section>

      <Section tone="white" spacing="md" aria-labelledby="money">
        <SectionHeading id="money" eyebrow="Formatting" title="Rand formatting" />
        <ul className="mt-8 space-y-2 font-mono text-sm">
          <li>formatZAR(2500000) → {formatZAR(2_500_000)}</li>
          <li>formatZARCompact(12400000) → {formatZARCompact(12_400_000)}</li>
          {budgetBands.map((band) => (
            <li key={band.value}>
              {band.value} → {formatBudgetBand(band)}
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
