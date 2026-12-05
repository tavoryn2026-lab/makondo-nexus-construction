import { z } from "zod";
import { budgetBands, clientTypes, provinces, timelines } from "@/content/forms";
import { services } from "@/content/services";
import { formatNumber } from "@/lib/format";

// Zod 4 probes for eval support with `new Function` to speed up parsing.
// The site's Content-Security-Policy forbids eval, so the probe would be
// reported as a CSP violation. Jitless mode skips the probe; the form is
// small, so the speed difference is not measurable.
z.config({ jitless: true });

/**
 * Validation for the demonstration enquiry form. It runs only in the browser:
 * the form never sends, stores or logs what is typed.
 */

/**
 * Maximum lengths, shared by the schema and the inputs' maxLength attributes
 * so the browser and the validation always agree.
 */
export const enquiryLimits = {
  name: 100,
  email: 254,
  phone: 20,
  message: 2000,
} as const;

/** Strip spaces, hyphens, brackets and a "(0)" trunk prefix after +27. */
export function normalisePhone(value: string): string {
  return value.replace(/\(0\)/g, "").replace(/[\s\-()]/g, "");
}

/** South African numbers: 0XX XXX XXXX or +27 XX XXX XXXX. */
const SA_PHONE = /^(\+27|0)[1-9]\d{8}$/;

const requiredChoice = (values: readonly string[], message: string) =>
  z.string().refine((value) => values.includes(value), { message });

export const serviceOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: "not-sure", label: "Not sure yet" },
];

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(enquiryLimits.name, `Name must be ${enquiryLimits.name} characters or fewer`),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address")
    .max(enquiryLimits.email, `Email address must be ${enquiryLimits.email} characters or fewer`)
    .pipe(z.email("Enter an email address in the correct format, like name@example.co.za")),
  phone: z
    .string()
    .trim()
    .max(enquiryLimits.phone, `Phone number must be ${enquiryLimits.phone} characters or fewer`)
    .refine((value) => value === "" || SA_PHONE.test(normalisePhone(value)), {
      message: "Enter a South African phone number, like 082 123 4567 or +27 82 123 4567",
    }),
  clientType: requiredChoice(
    clientTypes.map((option) => option.value),
    "Select whether this is a residential or commercial project",
  ),
  service: requiredChoice(
    serviceOptions.map((option) => option.value),
    "Select the service you need",
  ),
  province: requiredChoice(provinces, "Select the province where the project is"),
  budget: requiredChoice(
    budgetBands.map((band) => band.value),
    "Select an indicative budget",
  ),
  timeline: requiredChoice(
    timelines.map((option) => option.value),
    "Select when you would like to start",
  ),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little more about your project (at least 20 characters)")
    .max(
      enquiryLimits.message,
      `Project details must be ${formatNumber(enquiryLimits.message)} characters or fewer`,
    ),
  consent: z.literal("yes", { error: "Confirm that you understand this is a demonstration form" }),
});

export type EnquiryField = keyof z.infer<typeof enquirySchema>;

/** Field order, used to focus the first invalid field. */
export const enquiryFields: EnquiryField[] = [
  "name",
  "email",
  "phone",
  "clientType",
  "service",
  "province",
  "budget",
  "timeline",
  "message",
  "consent",
];

export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

/**
 * Service slug to pre-select, from a link such as /contact?service=renovations-and-extensions.
 * Anything that is not a known service is ignored.
 */
export function serviceFromQuery(search: string): string | undefined {
  const value = new URLSearchParams(search).get("service");
  return value && services.some((service) => service.slug === value) ? value : undefined;
}

/** Validate raw form values; returns an empty object when everything is valid. */
export function validateEnquiry(values: Record<EnquiryField, string>): EnquiryErrors {
  const result = enquirySchema.safeParse(values);
  if (result.success) return {};
  const errors: EnquiryErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as EnquiryField;
    errors[field] ??= issue.message;
  }
  return errors;
}
