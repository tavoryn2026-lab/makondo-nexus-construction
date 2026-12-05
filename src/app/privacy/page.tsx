import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { facts } from "@/content/facts";
import { privacy } from "@/content/privacy";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy",
  description:
    "How the Makondo Nexus website handles your information: nothing you type is collected, sent or stored.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const { privacyContact } = facts;
  return (
    <main id="main">
      <PageHero {...privacy.hero} />
      <Section tone="white" aria-label="Privacy notice">
        <div className="max-w-3xl">
          <p className="text-sm text-charcoal-600">Last updated {privacy.updated}</p>
          {privacy.sections.map((section) => (
            <section key={section.title} className="mt-10">
              <h2 className="text-h3 font-semibold">{section.title}</h2>
              <div className="mt-4 space-y-4 text-charcoal-600">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
          <section className="mt-10" aria-labelledby="privacy-contact-heading">
            <h2 id="privacy-contact-heading" className="text-h3 font-semibold">
              Privacy requests
            </h2>
            <p className="mt-4 text-charcoal-600">
              Send privacy requests to {privacyContact.name}:
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                Email:{" "}
                <a
                  className="font-semibold [overflow-wrap:anywhere] text-blue-700 underline underline-offset-4 hover:text-charcoal-950"
                  href={`mailto:${privacyContact.email}?subject=${encodeURIComponent("Privacy request")}`}
                >
                  {privacyContact.email}
                </a>
              </li>
              <li>
                Phone:{" "}
                <a
                  className="font-semibold text-blue-700 underline underline-offset-4 hover:text-charcoal-950"
                  href={`tel:${privacyContact.phoneInternational}`}
                >
                  {privacyContact.phoneDisplay}
                </a>
              </li>
            </ul>
          </section>
        </div>
      </Section>
    </main>
  );
}
