import { expect, test } from "@playwright/test";
import { facts } from "../../src/content/facts";
import { tenderTiers } from "../../src/content/services";
import {
  composeEnquiry,
  emailEnquiryLink,
  enquiryFields,
  enquiryLimits,
  serviceFromQuery,
  serviceOptions,
  validateEnquiry,
  whatsappEnquiryLink,
  type EnquiryValues,
} from "../../src/lib/validation";

/** The contact page's message helper: validation and composition only, no sending. */

const valid: EnquiryValues = {
  name: "Thandi Mokoena",
  business: "",
  service: "small-pricing",
  tenderReference: "",
  closingDate: "",
  message: "Please check the BOQ arithmetic before we submit.",
};

test("a complete message is valid", () => {
  expect(validateEnquiry(valid)).toEqual({});
});

test("name, service and message are required; the rest is optional", () => {
  const errors = validateEnquiry({
    name: "",
    business: "",
    service: "",
    tenderReference: "",
    closingDate: "",
    message: "",
  });
  expect(Object.keys(errors).sort()).toEqual(["message", "name", "service"]);
});

test("unknown services are rejected", () => {
  expect(validateEnquiry({ ...valid, service: "residential-construction" }).service).toBeDefined();
});

test("every tender tier is an option, priced from facts", () => {
  for (const tier of tenderTiers) {
    const option = serviceOptions.find((o) => o.value === tier.slug);
    expect(option, tier.slug).toBeDefined();
  }
  expect(serviceOptions.find((o) => o.value === "readiness-review")?.label).toContain(
    `R ${facts.tenderTiers.readinessReview.fromZAR}`,
  );
});

test("closing date must be a real date when given", () => {
  expect(validateEnquiry({ ...valid, closingDate: "2027-01-31" })).toEqual({});
  expect(validateEnquiry({ ...valid, closingDate: "2027-02-30" }).closingDate).toBeDefined();
  expect(validateEnquiry({ ...valid, closingDate: "31/01/2027" }).closingDate).toBeDefined();
});

test("length limits match the schema", () => {
  const long = (n: number) => "a".repeat(n + 1);
  expect(validateEnquiry({ ...valid, name: long(enquiryLimits.name) }).name).toBeDefined();
  expect(validateEnquiry({ ...valid, message: long(enquiryLimits.message) }).message).toBeDefined();
  expect(
    validateEnquiry({ ...valid, tenderReference: long(enquiryLimits.tenderReference) })
      .tenderReference,
  ).toBeDefined();
});

test("field order covers every field once", () => {
  expect(new Set(enquiryFields).size).toBe(enquiryFields.length);
  expect(enquiryFields).toHaveLength(6);
});

test("?service= pre-selects only known options", () => {
  expect(serviceFromQuery("?service=standard-pricing")).toBe("standard-pricing");
  expect(serviceFromQuery("?service=business-records")).toBe("business-records");
  expect(serviceFromQuery("?service=nope")).toBeUndefined();
  expect(serviceFromQuery("")).toBeUndefined();
});

test("the composed message leaves out empty optional fields", () => {
  const text = composeEnquiry(valid);
  expect(text).toContain("Name: Thandi Mokoena");
  expect(text).toContain("Help needed: Small Tender Pricing");
  expect(text).not.toContain("Business:");
  expect(text).not.toContain("Closing date:");
  expect(text.endsWith(valid.message)).toBe(true);
});

test("the composed message includes tender details and a readable date", () => {
  const text = composeEnquiry({
    ...valid,
    business: "Mokoena Civils",
    tenderReference: "BID-2027-014",
    closingDate: "2027-01-31",
  });
  expect(text).toContain("Business: Mokoena Civils");
  expect(text).toContain("Tender reference: BID-2027-014");
  expect(text).toContain("Closing date: 31 January 2027");
});

test("send links go only to the company's published WhatsApp number and email", () => {
  const text = composeEnquiry(valid);
  const wa = new URL(whatsappEnquiryLink(text));
  expect(wa.origin + wa.pathname).toBe(`https://wa.me/${facts.whatsappNumber}`);
  expect(wa.searchParams.get("text")).toBe(text);
  const mail = emailEnquiryLink(text, valid);
  expect(mail.startsWith(`mailto:${facts.email}?`)).toBe(true);
  expect(decodeURIComponent(mail)).toContain("Enquiry: Small Tender Pricing");
});
