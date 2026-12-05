import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import type { ContactPlaceholder } from "@/types/content";

const contactIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  Phone,
  Email: Mail,
  Office: MapPin,
  "Office hours": Clock,
};

function ContactRow({ item }: { item: ContactPlaceholder }) {
  const Icon = contactIcons[item.label] ?? MapPin;
  return (
    <li className="flex gap-3">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-orange-500" />
      <div>
        <p className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-widest text-steel-400 uppercase">
          {item.label}
          {item.isPlaceholder ? <Badge variant="placeholder" /> : null}
        </p>
        <p className="mt-1 text-sm text-steel-300">{item.value}</p>
      </div>
    </li>
  );
}

/** Site footer: closing call to action, navigation, placeholder contacts and disclaimer. */
export function Footer() {
  const contacts = Object.values(site.contact);
  return (
    <footer className="border-t border-white/10 bg-charcoal-950 blueprint-grid text-white">
      <Container>
        {/* Closing call to action */}
        <div className="flex flex-col gap-8 border-b border-white/10 py-14 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-eyebrow tracking-[0.2em] text-orange-500 uppercase">
              Start a project
            </p>
            <p className="mt-3 font-display text-h2 font-bold text-balance">
              Planning a home, a workplace or an upgrade? Let&rsquo;s talk it through.
            </p>
          </div>
          <ButtonLink
            href={site.primaryCta.href}
            size="lg"
            arrow
            className="self-start md:self-auto"
          >
            {site.primaryCta.label}
          </ButtonLink>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm text-sm text-steel-300">{site.tagline}</p>
            <p className="mt-6 flex flex-wrap items-center gap-2 text-sm text-steel-400">
              <span>Service areas:</span>
              {site.serviceAreas.join(", ")}
              <Badge variant="placeholder" />
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="font-mono text-xs tracking-widest text-steel-400 uppercase">Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-10 items-center text-sm text-steel-300 transition-colors hover:text-orange-500"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs tracking-widest text-steel-400 uppercase">Contact</h2>
            <ul className="mt-5 space-y-5">
              {contacts.map((item) => (
                <ContactRow key={item.label} item={item} />
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <p className="max-w-4xl text-xs leading-relaxed text-steel-400">
            <Badge variant="fictional" className="mr-2 align-middle" />
            {site.disclaimer}
          </p>
          <div className="mt-6 flex flex-col gap-4 text-xs text-steel-400 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {site.name}. Demonstration website.</p>
            <a
              href="#top"
              className="inline-flex min-h-10 items-center gap-2 self-start text-steel-300 transition-colors hover:text-orange-500 sm:self-auto"
            >
              Back to top
              <ArrowUp aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
