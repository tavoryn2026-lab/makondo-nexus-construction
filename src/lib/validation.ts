import { z } from "zod";
import { facts } from "@/content/facts";
import { tenderTiers } from "@/content/services";
import { formatNumber, formatZAR } from "@/lib/format";

// Zod 4 probes for eval support with `new Function` to speed up parsing.
// The site's Content-Security-Policy forbids eval, so the probe would be
// reported as a CSP violation. Jitless mode skips the probe; the form is
// small, so the speed difference is not measurable.
z.config({ jitless: true });

/**
 * Validation and message composition for the contact page's message helper.
 * It runs only in the browser: the site never sends, stores or logs what is
 * typed. The visitor sends the composed message themselves, from WhatsApp or
 * their own email app.
 */

/**
 * Maximum lengths, shared by the schema and the inputs' maxLength attributes
 * so the browser and the validation always agree. The message is kept short
 * enough to fit in a WhatsApp link.
 */
export const enquiryLimits = {
  name: 100,
  business: 120,
  tenderReference: 100,
  message: 1000,
} as const;

/** What the visitor needs help with. Values double as ?service= link values. */
export const serviceOptions = [
  ...tenderTiers.map((tier) => ({
    value: tier.slug,
    label: `${tier.title} (from ${formatZAR(tier.fromZAR ?? 0)})`,
  })),
  { value: "tender-pricing", label: "Tender help: not sure which scope" },
  { value: "larger-tender", label: "Larger, complex or urgent tender (written quotation)" },
  { value: "business-records", label: "Business records setup (written quotation)" },
  { value: "other", label: "Something else" },
] as const;

export type ServiceValue = (typeof serviceOptions)[number]["value"];

const serviceValues = serviceOptions.map((option) => option.value) as string[];

/** Accepts "" or a real calendar date in YYYY-MM-DD form (from <input type="date">). */
function isOptionalDate(value: string): boolean {
  if (value === "") return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your name")
    .max(enquiryLimits.name, `Name must be ${enquiryLimits.name} characters or fewer`),
  business: z
    .string()
    .trim()
    .max(
      enquiryLimits.business,
      `Business name must be ${enquiryLimits.business} characters or fewer`,
    ),
  service: z.string().refine((value) => serviceValues.includes(value), {
    message: "Select what you need help with",
  }),
  tenderReference: z
    .string()
    .trim()
    .max(
      enquiryLimits.tenderReference,
      `Tender reference must be ${enquiryLimits.tenderReference} characters or fewer`,
    ),
  closingDate: z.string().refine(isOptionalDate, {
    message: "Enter the closing date as a full date, like 2027-01-31",
  }),
  message: z
    .string()
    .trim()
    .min(10, "Tell us briefly what needs checking, pricing or organising (at least 10 characters)")
    .max(
      enquiryLimits.message,
      `Your message must be ${formatNumber(enquiryLimits.message)} characters or fewer`,
    ),
});

export type EnquiryField = keyof z.infer<typeof enquirySchema>;
export type EnquiryValues = Record<EnquiryField, string>;

/** Field order, used to focus the first invalid field. */
export const enquiryFields: EnquiryField[] = [
  "name",
  "business",
  "service",
  "tenderReference",
  "closingDate",
  "message",
];

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/**
 * Service to pre-select, from a link such as /contact?service=small-pricing.
 * Anything that is not a known option is ignored.
 */
export function serviceFromQuery(search: string): ServiceValue | undefined {
  const value = new URLSearchParams(search).get("service");
  return value && serviceValues.includes(value) ? (value as ServiceValue) : undefined;
}

/** Validate raw form values; returns an empty object when everything is valid. */
export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const result = enquirySchema.safeParse(values);
  if (result.success) return {};
  const errors: EnquiryErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as EnquiryField;
    errors[field] ??= issue.message;
  }
  return errors;
}

/** "2027-01-31" → "31 January 2027", without Intl (engines format en-ZA differently). */
function formatDate(value: string): string {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const [year, month, day] = value.split("-").map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}

/** The first message, written from valid values. Empty optional fields are left out. */
export function composeEnquiry(values: EnquiryValues): string {
  const service = serviceOptions.find((option) => option.value === values.service);
  const lines = [
    `Hello ${facts.tradingName}.`,
    "",
    `Name: ${values.name.trim()}`,
    values.business.trim() ? `Business: ${values.business.trim()}` : null,
    `Help needed: ${service?.label ?? values.service}`,
    values.tenderReference.trim() ? `Tender reference: ${values.tenderReference.trim()}` : null,
    values.closingDate ? `Closing date: ${formatDate(values.closingDate)}` : null,
    "",
    values.message.trim(),
  ];
  return lines.filter((line) => line !== null).join("\n");
}

/** Link that opens WhatsApp with the message ready to send to the company. */
export function whatsappEnquiryLink(message: string): string {
  return `https://wa.me/${facts.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Link that opens the visitor's email app with the message ready to send. */
export function emailEnquiryLink(message: string, values: EnquiryValues): string {
  const service = serviceOptions.find((option) => option.value === values.service);
  const subject = `Enquiry: ${service?.label.replace(/ \(.*\)$/, "") ?? "Makondo Nexus"}`;
  return `mailto:${facts.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}
