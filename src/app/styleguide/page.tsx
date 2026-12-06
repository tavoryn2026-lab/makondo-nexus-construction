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
import { formatZAR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Design system",
  description: "Internal reference for the Makondo Nexus design system.",
  path: "/styleguide",
  noIndex: true,
});

const swatches = [
  { name: "charcoal-950", className: "bg-charcoal-950", hex: "#0A0B0D", use: "Page background" },
  { name: "charcoal-900", className: "bg-charcoal-900", hex: "#101216", use: "Raised band" },
  { name: "charcoal-800", className: "bg-charcoal-800", hex: "#15181D", use: "Panels and cards" },
  { name: "charcoal-600", className: "bg-charcoal-600", hex: "#262B33", use: "Hairlines" },
  { name: "steel-300", className: "bg-steel-300", hex: "#B8BDC5", use: "Body text on graphite" },
  { name: "steel-500", className: "bg-steel-500", hex: "#7C838D", use: "Supporting labels" },
  { name: "lime-400", className: "bg-lime-400", hex: "#C2F14B", use: "Primary actions, markers" },
  { name: "blue-500", className: "bg-blue-500", hex: "#3B82E0", use: "Focus ring" },
  { name: "amber-400", className: "bg-amber-400", hex: "#F5B84A", use: "Warning state" },
  { name: "red-400", className: "bg-red-400", hex: "#FF7A6B", use: "Error state" },
] as const;

const typeScale = [
  {
    token: "text-display",
    className: "font-display text-display font-stretch-expanded font-extrabold uppercase",
    sample: "See the cost",
  },
  {
    token: "text-h1",
    className: "font-display text-h1 font-bold",
    sample: "Tender pricing and BOQ reviews",
  },
  { token: "text-h2", className: "font-display text-h2 font-bold", sample: "Choose your scope" },
  {
    token: "text-h3",
    className: "font-display text-h3 font-semibold",
    sample: "Small Tender Pricing",
  },
  {
    token: "text-lead",
    className: "text-lead",
    sample: "Clear scope. Written outputs. Useful next steps.",
  },
  {
    token: "text-base",
    className: "text-base",
    sample: "Body copy in Inter at 16 px with a 1.6 line height for comfortable reading.",
  },
  {
    token: "text-eyebrow (mono)",
    className: "font-mono text-eyebrow uppercase tracking-[0.2em]",
    sample: "Step 01 · Send the current pack",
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
    title: "Sample question one?",
    content: "Sample answer text for the accordion component.",
  },
  {
    id: "faq-2",
    title: "Sample question two?",
    content: "Only one answer is open at a time.",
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
          <div className="flex min-h-40 items-center justify-center border border-white/10 bg-charcoal-950 p-8">
            <Wordmark tone="light" size="lg" />
          </div>
        </div>
      </Section>

      <Section tone="light" spacing="md" aria-labelledby="colours">
        <SectionHeading id="colours" eyebrow="Tokens" title="Colour" />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {swatches.map((s, i) => (
            <Reveal as="li" delay={(i % 3) as 0 | 1 | 2} key={s.name} className="rounded-xl glass">
              <div className={`${s.className} h-24 border-b border-white/10`} />
              <div className="p-4">
                <p className="font-mono text-sm font-medium">{s.name}</p>
                <p className="font-mono text-sm text-steel-300">{s.hex}</p>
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
        <dl className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {typeScale.map((t) => (
            <div key={t.token} className="grid gap-2 py-6 md:grid-cols-[12rem_1fr]">
              <dt className="font-mono text-sm text-steel-300">{t.token}</dt>
              <dd className={t.className}>{t.sample}</dd>
            </div>
          ))}
        </dl>
        <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {spacing.map((s) => (
            <div key={s.token} className="border-l-2 border-lime-400 pl-4">
              <dt className="font-mono text-xs tracking-widest text-steel-300 uppercase">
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
              that turns blue on hover.
            </p>
          </div>
          <div>
            <Label>Badges</Label>
            <div className="flex flex-wrap gap-3">
              <Badge variant="preview" />
              <Badge variant="placeholder" />
              <Badge variant="accent">From R 750</Badge>
              <Badge>Tender pricing</Badge>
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
              Talk to Nexus
            </ButtonLink>
            <ButtonLink href="/styleguide#actions-light" variant="outline" size="lg">
              Outline
            </ButtonLink>
            <ButtonLink href="/styleguide#actions-light" variant="ghost" arrow>
              Ghost link
            </ButtonLink>
          </div>
          <p className="max-w-xl text-steel-300">
            Body copy with an <TextLink href="/styleguide#actions-light">inline text link</TextLink>{" "}
            for light backgrounds.
          </p>
          <div className="flex flex-wrap gap-3">
            <Badge variant="preview" />
            <Badge variant="placeholder" />
            <Badge>Business records</Badge>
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
          <li>formatZAR(4500) → {formatZAR(4_500)}</li>
        </ul>
      </Section>
    </main>
  );
}
