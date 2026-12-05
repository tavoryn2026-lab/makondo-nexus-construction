import { ArrowUpRight, Mail, MessageSquareText, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";
import type { CtaBandContent } from "@/types/content";
import { BreakableText } from "@/components/ui/BreakableText";

const channels = [
  { key: "whatsapp", Icon: MessageSquareText, item: site.contact.whatsapp },
  { key: "phone", Icon: Phone, item: site.contact.phone },
  { key: "email", Icon: Mail, item: site.contact.email },
] as const;

/**
 * Closing enquiry section: a lit graphite panel with the heading and buttons,
 * and the company's published WhatsApp, phone and email as direct tiles.
 */
export function CtaBand({ content }: { content: CtaBandContent }) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-charcoal-950 text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 arch-grid [mask-image:radial-gradient(ellipse_60%_70%_at_50%_100%,#000,transparent)]" />
        <div className="absolute -bottom-1/2 left-1/2 size-[70rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(194_241_75/0.12),transparent)]" />
      </div>
      <Container className="py-20 sm:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">{content.eyebrow}</Eyebrow>
          <h2
            id="cta-heading"
            className="mt-5 text-[clamp(1.75rem,1rem+3vw,3.5rem)] leading-[1.05] font-extrabold font-stretch-expanded"
          >
            {content.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lead text-steel-300">{content.description}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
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
        <ul className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3">
          {channels.map(({ key, Icon, item }, index) => {
            const external = item.href?.startsWith("https://");
            return (
              <Reveal as="li" key={key} delay={(index % 3) as 0 | 1 | 2}>
                <a
                  href={item.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full min-h-24 items-center gap-4 rounded-lg glass p-5 transition-[border-color,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-lime-400/40"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-md border border-lime-400/30 bg-lime-400/10 text-lime-400">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[0.6875rem] tracking-[0.18em] text-steel-400 uppercase">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold [overflow-wrap:anywhere] text-white">
                      <BreakableText text={item.value} />
                    </span>
                    {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="ml-auto size-4 shrink-0 text-steel-400 transition-colors group-hover:text-lime-300"
                  />
                </a>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
