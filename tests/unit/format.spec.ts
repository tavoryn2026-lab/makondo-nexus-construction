import { expect, test } from "@playwright/test";
import { formatNumber, formatZAR, formatZARCompact } from "../../src/lib/format";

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

test("formatZARCompact uses a decimal comma and at most one decimal place", () => {
  expect(formatZARCompact(12_400_000)).toBe("R12,4 million");
  expect(formatZARCompact(3_000_000)).toBe("R3 million");
  expect(formatZARCompact(1_250_000)).toBe("R1,3 million");
  expect(formatZARCompact(2_950_000)).toBe("R3 million");
  expect(formatZARCompact(850_000)).toBe("R 850 000");
});
