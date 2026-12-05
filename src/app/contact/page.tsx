import { ContactChannels } from "@/components/contact/ContactChannels";
import { EnquiryBuilder } from "@/components/forms/EnquiryBuilder";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { contact } from "@/content/contact";
import { site } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { Check, X } from "lucide-react";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Makondo Nexus by WhatsApp, phone or email about tender pricing, BOQ reviews or business records.",
  path: "/contact",
  shareImage: { label: "Contact", title: contact.hero.title },
});

export default function ContactPage() {
  return (
    <main id="main">
      {/* Text-only hero, so the contact options appear sooner on small screens. */}
      <PageHero
        eyebrow={contact.hero.eyebrow}
        title={contact.hero.title}
        highlight={contact.hero.highlight}
        intro={contact.hero.intro}
      >
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={site.contact.whatsapp.href} size="lg" arrow external>
            WhatsApp Nexus
          </ButtonLink>
          <ButtonLink href={site.contact.phone.href} size="lg" variant="secondary">
            Call {site.contact.phone.value}
          </ButtonLink>
        </div>
      </PageHero>
      <Section aria-label="Contact details and message helper">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="grid min-w-0 grid-cols-1 gap-10 lg:col-span-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="border border-concrete-200 bg-white p-6">
                <h2 className="text-h3 font-semibold">{contact.send.title}</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {contact.send.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-blue-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-concrete-200 bg-white p-6">
                <h2 className="text-h3 font-semibold">{contact.doNotSend.title}</h2>
                <ul className="mt-4 space-y-2 text-sm">
                  {contact.doNotSend.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <X aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-red-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <EnquiryBuilder {...contact.builder} />
          </div>
          <aside
            aria-label="Contact details"
            className="grid min-w-0 grid-cols-1 gap-6 lg:sticky lg:top-28 lg:col-span-4"
          >
            <ContactChannels {...contact.channels} />
            <ul className="space-y-3 text-sm text-charcoal-600">
              {contact.terms.map((term) => (
                <li key={term} className="border-l-2 border-green-500 pl-3">
                  {term}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </main>
  );
}
