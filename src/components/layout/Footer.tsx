import { ArrowUp, Mail, MapPin, MessageSquareText, Phone } from "lucide-react";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";
import type { ContactChannel } from "@/types/content";
import { BreakableText } from "@/components/ui/BreakableText";

const contactIcons: Record<keyof typeof site.contact, ComponentType<SVGProps<SVGSVGElement>>> = {
  whatsapp: MessageSquareText,
  phone: Phone,
  email: Mail,
  address: MapPin,
};

const linkClasses =
  "inline-flex min-h-10 items-center text-sm text-steel-300 transition-colors duration-200 hover:text-lime-300 focus-visible:text-lime-300";

function ContactRow({ id, item }: { id: keyof typeof site.contact; item: ContactChannel }) {
  const Icon = contactIcons[id];
  const external = item.href?.startsWith("https://");
  return (
    <li className="flex gap-3">
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-lime-400" />
      <div>
        <p className="font-mono text-xs tracking-widest text-steel-400 uppercase">{item.label}</p>
        {item.href ? (
          <a
            href={item.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={linkClasses}
          >
            <BreakableText text={item.value} />
            {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
          </a>
        ) : (
          <p className="mt-1 text-sm text-steel-300">{item.value}</p>
        )}
      </div>
    </li>
  );
}

/** Site footer: navigation, real contact details, company details and the preview notice. */
export function Footer() {
  const contacts = Object.entries(site.contact) as [keyof typeof site.contact, ContactChannel][];
  return (
    <footer className="border-t border-white/10 bg-charcoal-950 blueprint-grid text-white">
      <Container>
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="dark" />
            <p className="mt-6 max-w-sm text-sm text-steel-300">{site.tagline}</p>
            <p className="mt-6 max-w-sm text-sm text-steel-400">{site.serviceArea}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <h2 className="font-mono text-xs tracking-widest text-steel-400 uppercase">Explore</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1">
              {[...site.nav, ...site.footerNav].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClasses}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs tracking-widest text-steel-400 uppercase">Contact</h2>
            <ul className="mt-5 space-y-5">
              {contacts.map(([id, item]) => (
                <ContactRow key={id} id={id} item={item} />
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <p className="max-w-4xl text-xs leading-relaxed text-steel-400">
            <Badge variant="preview" className="mr-2 align-middle" />
            {site.disclaimer}
          </p>
          <div className="mt-6 flex flex-col gap-4 text-xs text-steel-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {site.legalName} · Registration {site.registrationNumber}
            </p>
            <a
              href="#top"
              className="inline-flex min-h-10 items-center gap-2 self-start text-steel-300 transition-colors duration-200 hover:text-lime-300 focus-visible:text-lime-300 sm:self-auto"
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
