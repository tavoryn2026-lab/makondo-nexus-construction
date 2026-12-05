import { expect, test } from "@playwright/test";
import { formatNumber, formatZAR, formatZARCents, parseAmount } from "../../src/lib/format";

/**
 * The site formats numbers by hand so every browser shows the same text
 * (WebKit's en-ZA locale data differs). These tests pin the output to what
 * Intl's en-ZA format gives in Node, the reference used for server rendering.
 */

const values = [0, 7, 21, 150, 999, 1000, 1850, 2000, 12345, 145000, 2500000, 12400000, 987654321];

test("formatNumber matches en-ZA grouping with non-breaking spaces", () => {
  const intl = new Intl.NumberFormat("en-ZA", { maximumFractionDigits: 0 });
  for (const value of values) expect(formatNumber(value)).toBe(intl.format(value));
  expect(formatNumber(2000)).toBe("2 000");
});

test("formatZAR matches the en-ZA rand format", () => {
  const intl = new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  });
  for (const value of values) expect(formatZAR(value)).toBe(intl.format(value));
});

test("formatZARCents keeps cents with a decimal comma", () => {
  expect(formatZARCents(10200)).toBe("R\u00a010\u00a0200,00");
  expect(formatZARCents(85.5)).toBe("R\u00a085,50");
  expect(formatZARCents(0.005)).toBe("R\u00a00,01");
  expect(formatZARCents(-9180.5)).toBe("-R\u00a09\u00a0180,50");
  expect(formatZARCents(-0.001)).toBe("R\u00a00,00");
  // Matches Intl's en-ZA currency format in Node.
  const intl = new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR" });
  for (const value of [0, 7.5, 1234.56, 2500000])
    expect(formatZARCents(value)).toBe(intl.format(value));
});

test("parseAmount reads South African and international number styles", () => {
  expect(parseAmount("1 020,50")).toBe(1020.5);
  expect(parseAmount("1\u00a0020")).toBe(1020);
  expect(parseAmount("1,020.50")).toBe(1020.5);
  expect(parseAmount("1.020,5")).toBe(1020.5);
  expect(parseAmount("R 85")).toBe(85);
  expect(parseAmount("85.25")).toBe(85.25);
  for (const bad of ["", "abc", "1..2", "12a"]) expect(parseAmount(bad)).toBeNaN();
});
