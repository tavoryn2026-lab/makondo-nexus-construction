import { PageHero } from "@/components/sections/PageHero";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { demoBusiness, demoLabel, demoTrackers, type DemoRow } from "@/content/demo-records";
import { formatZAR } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

/**
 * Read-only demo of a business records workbook, for external design review.
 *
 * - Every record shown is FICTIONAL SAMPLE DATA from src/content/demo-records.ts.
 * - Static: no form, input, storage, request or script of its own.
 * - Separate route: the real /business-records page is not changed.
 * - Kept out of search (noindex), the sitemap and the site navigation.
 */
export const metadata = buildMetadata({
  title: "Business records demo (fictional sample data)",
  description:
    "A read-only example of a configured records workbook, using fictional sample data only.",
  path: "/demo/business-records",
  noIndex: true,
});

function sum(rows: DemoRow[], statuses: DemoRow["status"][]) {
  return rows.filter((row) => statuses.includes(row.status)).reduce((t, r) => t + r.amountZAR, 0);
}

const statusStyles: Record<DemoRow["status"], string> = {
  Paid: "border-lime-500/40 bg-lime-400/10 text-lime-300",
  Received: "border-lime-500/40 bg-lime-400/10 text-lime-300",
  Done: "border-lime-500/40 bg-lime-400/10 text-lime-300",
  Due: "border-lime-400/30 bg-white/[0.04] text-lime-400",
  Open: "border-lime-400/30 bg-white/[0.04] text-lime-400",
  Overdue: "border-red-400/40 bg-red-400/10 text-red-400",
};

export default function BusinessRecordsDemoPage() {
  const invoices = demoTrackers.find((t) => t.slug === "customer-invoices")!.rows;
  const bills = demoTrackers.find((t) => t.slug === "supplier-bills")!.rows;
  const actions = demoTrackers.find((t) => t.slug === "weekly-actions")!.rows;

  const overview = [
    { label: "Invoiced this month", value: formatZAR(sum(invoices, ["Paid", "Due", "Overdue"])) },
    { label: "Customers still owe", value: formatZAR(sum(invoices, ["Due", "Overdue"])) },
    { label: "Owed to suppliers", value: formatZAR(sum(bills, ["Due"])) },
    {
      label: "Open weekly actions",
      value: String(actions.filter((a) => a.status === "Open").length),
    },
  ];

  return (
    <main id="main">
      <PageHero
        eyebrow="Business records · Read-only demo"
        title="What a records setup looks like."
        highlight="records setup"
        intro="An example Overview and six standard trackers, filled with fictional sample data so the design can be reviewed. Nothing here is a real business, customer or record."
      >
        <div className="flex flex-wrap items-center gap-4">
          <Badge variant="preview">{demoLabel}</Badge>
          <ButtonLink href="/business-records" variant="secondary" arrow>
            About the business records service
          </ButtonLink>
        </div>
      </PageHero>

      <div
        role="note"
        aria-label="Demo notice"
        className="border-y border-white/10 bg-white/[0.04] text-white"
      >
        <p className="mx-auto max-w-site px-5 py-4 text-sm sm:px-8 lg:px-10">
          <strong>{demoLabel}.</strong> {demoBusiness.name} is a fictional sample business. Every
          name, reference, date and amount is invented. This page is read-only: nothing can be
          entered, saved or sent.
        </p>
      </div>

      <Section tone="light" aria-labelledby="overview-heading">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="overview-heading"
            eyebrow="Overview sheet"
            title={demoBusiness.name}
            intro={`${demoBusiness.descriptor} · ${demoBusiness.period} · Maintained by: ${demoBusiness.maintainedBy}`}
          />
        </div>
        <dl className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {overview.map((item) => (
            <div key={item.label} className="card-beam relative bg-charcoal-800 p-6">
              <dt className="text-sm text-steel-300">{item.label}</dt>
              <dd className="mt-2 font-display text-h2 font-bold">{item.value}</dd>
            </div>
          ))}
        </dl>

        <nav aria-label="Workbook sheets" className="mt-10">
          <ul className="flex flex-wrap gap-2">
            {demoTrackers.map((tracker) => (
              <li key={tracker.slug}>
                <a
                  href={`#${tracker.slug}`}
                  className="inline-flex min-h-11 items-center border border-white/15 bg-charcoal-800 px-4 text-sm font-semibold hover:border-white/60 hover:bg-charcoal-950 hover:text-white"
                >
                  {tracker.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <Section tone="white" aria-label="Tracker sheets">
        <div className="space-y-16">
          {demoTrackers.map((tracker) => (
            <section key={tracker.slug} id={tracker.slug} aria-labelledby={`${tracker.slug}-title`}>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id={`${tracker.slug}-title`} className="text-h3 font-semibold">
                  {tracker.title}
                </h2>
                <p className="text-sm text-steel-300">{tracker.purpose}</p>
              </div>
              <div
                role="region"
                aria-label={`${tracker.title} table (sample data)`}
                tabIndex={0}
                className="mt-4 overflow-x-auto border border-white/10"
              >
                <table className="w-full min-w-[44rem] table-fixed text-left text-sm">
                  <caption className="sr-only">
                    {tracker.title}, fictional sample data for {demoBusiness.name}
                  </caption>
                  <colgroup>
                    <col className="w-[10%]" />
                    <col className="w-[14%]" />
                    <col className="w-[20%]" />
                    <col className="w-[30%]" />
                    <col className="w-[13%]" />
                    <col className="w-[13%]" />
                  </colgroup>
                  <thead className="bg-charcoal-950 font-mono text-xs tracking-wider text-white uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Date
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Reference
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Party
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Description
                      </th>
                      <th scope="col" className="px-4 py-3 text-right font-medium">
                        Amount
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {tracker.rows.map((row) => (
                      <tr key={row.reference} className="odd:bg-white/[0.02]">
                        <td className="px-4 py-3 whitespace-nowrap">{row.date}</td>
                        <td className="px-4 py-3 font-mono text-xs whitespace-nowrap">
                          {row.reference}
                        </td>
                        <td className="px-4 py-3">{row.party}</td>
                        <td className="px-4 py-3">{row.description}</td>
                        <td className="px-4 py-3 text-right font-mono whitespace-nowrap">
                          {row.amountZAR ? formatZAR(row.amountZAR) : "–"}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              "inline-block border px-2 py-0.5 text-xs font-semibold",
                              statusStyles[row.status],
                            )}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
        <p className="mt-12 flex flex-wrap items-center gap-3 text-sm text-steel-300">
          <Badge variant="preview">{demoLabel}</Badge>
          Sample layout only. A real setup is built around your own records once scope and secure
          handling are agreed in writing.
        </p>
      </Section>
    </main>
  );
}
