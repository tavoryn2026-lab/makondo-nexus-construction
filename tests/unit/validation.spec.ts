import { expect, test } from "@playwright/test";
import { budgetBands, clientTypes, provinces, timelines } from "../../src/content/forms";
import { services } from "../../src/content/services";
import {
  enquiryFields,
  enquiryLimits,
  enquirySchema,
  normalisePhone,
  serviceFromQuery,
  serviceOptions,
  validateEnquiry,
  type EnquiryField,
} from "../../src/lib/validation";

/** A complete, valid enquiry. Each test changes one field. */
const valid: Record<EnquiryField, string> = {
  name: "Thandi Mokoena",
  email: "thandi@example.co.za",
  phone: "",
  clientType: "residential",
  service: "renovations-and-extensions",
  province: "Gauteng",
  budget: "500k-2m",
  timeline: "3-6-months",
  message: "A kitchen extension and a new covered patio.",
  consent: "yes",
};

const empty = Object.fromEntries(enquiryFields.map((field) => [field, ""])) as Record<
  EnquiryField,
  string
>;

test.describe("enquiry validation", () => {
  test("accepts a complete enquiry", () => {
    expect(validateEnquiry(valid)).toEqual({});
  });

  test("an empty form fails every required field but not the optional phone", () => {
    const errors = validateEnquiry(empty);
    expect(Object.keys(errors).sort()).toEqual(enquiryFields.filter((f) => f !== "phone").sort());
  });

  test("the field list matches the schema", () => {
    expect([...enquiryFields].sort()).toEqual(Object.keys(enquirySchema.shape).sort());
  });

  test("names are trimmed and need at least two characters", () => {
    expect(validateEnquiry({ ...valid, name: "  A  " }).name).toBe("Enter your full name");
    expect(validateEnquiry({ ...valid, name: "Jo" }).name).toBeUndefined();
    expect(validateEnquiry({ ...valid, name: "Nomvula O’Neill-Dlamini" }).name).toBeUndefined();
    expect(validateEnquiry({ ...valid, name: "x".repeat(enquiryLimits.name + 1) }).name).toMatch(
      /100 characters or fewer/,
    );
  });

  for (const email of [
    "thandi@example.co.za",
    "  info@example.com  ",
    "a.b+site@sub.example.org",
  ]) {
    test(`accepts email ${JSON.stringify(email)}`, () => {
      expect(validateEnquiry({ ...valid, email }).email).toBeUndefined();
    });
  }

  for (const email of ["thandi", "thandi@", "@example.com", "thandi@example", "a b@example.com"]) {
    test(`rejects email ${JSON.stringify(email)}`, () => {
      expect(validateEnquiry({ ...valid, email }).email).toMatch(/correct format/);
    });
  }

  test("asks for an email address when it is empty", () => {
    expect(validateEnquiry({ ...valid, email: "   " }).email).toBe("Enter your email address");
  });
});

test.describe("South African phone numbers", () => {
  const accepted = [
    "082 123 4567",
    "0821234567",
    "011 555 0123",
    "+27 82 123 4567",
    "+27821234567",
    "+27 (0)82 123-4567",
    "(011) 555-0123",
  ];
  const rejected = [
    "12345",
    "082 123 456",
    "082 123 45678",
    "0021234567",
    "+44 20 7946 0958",
    "+27 0821234567",
    "082-ABC-4567",
  ];

  for (const phone of accepted) {
    test(`accepts ${phone}`, () => {
      expect(validateEnquiry({ ...valid, phone }).phone).toBeUndefined();
    });
  }

  for (const phone of rejected) {
    test(`rejects ${phone}`, () => {
      expect(validateEnquiry({ ...valid, phone }).phone).toMatch(/South African phone number/);
    });
  }

  test("normalises spacing, brackets, hyphens and the (0) trunk prefix", () => {
    expect(normalisePhone("+27 (0)82 123-4567")).toBe("+27821234567");
    expect(normalisePhone("(011) 555-0123")).toBe("0115550123");
  });

  test("phone is optional", () => {
    expect(validateEnquiry({ ...valid, phone: "   " }).phone).toBeUndefined();
  });
});

test.describe("choices", () => {
  test("only listed options are accepted", () => {
    const errors = validateEnquiry({
      ...valid,
      clientType: "industrial",
      service: "plumbing",
      province: "Gauteng ",
      budget: "1m",
      timeline: "tomorrow",
    });
    expect(Object.keys(errors).sort()).toEqual(
      ["budget", "clientType", "province", "service", "timeline"].sort(),
    );
  });

  test("every option offered in the form is valid", () => {
    for (const { value } of clientTypes)
      expect(validateEnquiry({ ...valid, clientType: value })).toEqual({});
    for (const { value } of serviceOptions)
      expect(validateEnquiry({ ...valid, service: value })).toEqual({});
    for (const province of provinces) expect(validateEnquiry({ ...valid, province })).toEqual({});
    for (const { value } of budgetBands)
      expect(validateEnquiry({ ...valid, budget: value })).toEqual({});
    for (const { value } of timelines)
      expect(validateEnquiry({ ...valid, timeline: value })).toEqual({});
  });

  test("service options stay in step with the services content", () => {
    expect(serviceOptions.map((option) => option.value)).toEqual([
      ...services.map((service) => service.slug),
      "not-sure",
    ]);
  });

  test("all nine provinces are offered", () => {
    expect(provinces).toHaveLength(9);
  });
});

test.describe("project details and consent", () => {
  test("project details need 20 to 2 000 characters", () => {
    expect(validateEnquiry({ ...valid, message: "Too short" }).message).toMatch(/at least 20/);
    expect(
      validateEnquiry({ ...valid, message: "x".repeat(enquiryLimits.message) }).message,
    ).toBeUndefined();
    expect(
      validateEnquiry({ ...valid, message: "x".repeat(enquiryLimits.message + 1) }).message,
    ).toBe("Project details must be 2 000 characters or fewer");
  });

  test("consent must be ticked", () => {
    expect(validateEnquiry({ ...valid, consent: "" }).consent).toMatch(/demonstration form/);
    expect(validateEnquiry({ ...valid, consent: "on" }).consent).toMatch(/demonstration form/);
  });
});

test.describe("service pre-selection from the URL", () => {
  test("pre-selects a known service", () => {
    expect(serviceFromQuery("?service=civil-and-structural-works")).toBe(
      "civil-and-structural-works",
    );
  });

  for (const search of [
    "",
    "?service=",
    "?service=not-sure",
    "?service=plumbing",
    "?service=%3Cscript%3E",
    "?other=1",
  ]) {
    test(`ignores ${JSON.stringify(search)}`, () => {
      expect(serviceFromQuery(search)).toBeUndefined();
    });
  }
});
