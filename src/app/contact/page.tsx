import { ContactDetails } from "@/components/contact/ContactDetails";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { contact } from "@/content/contact";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Request a construction quote from Makondo Nexus Construction. This is a demonstration website: the enquiry form checks your answers in the browser and sends nothing.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main">
      {/* Text-only hero, so the form appears sooner on small screens. */}
      <PageHero
        eyebrow={contact.hero.eyebrow}
        title={contact.hero.title}
        intro={contact.hero.intro}
      />
      <Section aria-label="Enquiry form and contact details">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <EnquiryForm {...contact.form} consent={contact.consent} />
          </div>
          <aside aria-label="Contact details" className="lg:sticky lg:top-28 lg:col-span-4">
            <ContactDetails />
          </aside>
        </div>
      </Section>
    </main>
  );
}
