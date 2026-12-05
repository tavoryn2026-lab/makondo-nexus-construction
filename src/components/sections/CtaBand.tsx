import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import type { CtaBandContent } from "@/types/content";

/** Closing call to action: green rule, heading, short text and one or two buttons. */
export function CtaBand({ content }: { content: CtaBandContent }) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-charcoal-900 nexus-glow text-white"
    >
      <div aria-hidden="true" className="h-2 hazard-stripes" />
      <Container className="py-16 sm:py-24">
        <Reveal className="grid gap-8 border-l-4 border-green-500 pl-6 sm:pl-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow tone="dark">{content.eyebrow}</Eyebrow>
            <h2 id="cta-heading" className="mt-4 text-h2 font-bold">
              {content.title}
            </h2>
            <p className="mt-4 max-w-2xl text-lead text-steel-300">{content.description}</p>
          </div>
          <div className="flex flex-wrap gap-4 lg:col-span-4 lg:justify-end">
            <ButtonLink href={content.primary.href} size="lg" arrow>
              {content.primary.label}
            </ButtonLink>
            {content.secondary ? (
              <ButtonLink href={content.secondary.href} size="lg" variant="secondary">
                {content.secondary.label}
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
