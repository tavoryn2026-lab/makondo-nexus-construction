import type { BudgetBand } from "@/types/content";

const LOCALE = "en-ZA";

/**
 * Group a whole number in South African style with non-breaking spaces,
 * e.g. 2000 → "2 000". Done by hand rather than with Intl, because browsers
 * ship different locale data: WebKit formats en-ZA numbers differently from
 * Chromium, Firefox and Node, which would change text after hydration.
 */
export function formatNumber(value: number): string {
  return String(Math.trunc(value)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}

/**
 * Format a whole-rand amount in South African style, e.g. 2500000 → "R 2 500 000".
 * Non-breaking spaces keep the amount on one line. Gives the same text as
 * Intl's en-ZA currency format in Node, but identically in every browser.
 */
export function formatZAR(amount: number): string {
  return `R\u00a0${formatNumber(Math.round(amount))}`;
}

/** Short form for large figures, e.g. 12400000 → "R12,4 million". */
export function formatZARCompact(amount: number): string {
  if (amount >= 1_000_000) {
    // One decimal place at most, with a decimal comma: 12400000 → "12,4".
    const millions = Math.round(amount / 100_000) / 10;
    return `R${String(millions).replace(".", ",")} million`;
  }
  return formatZAR(amount);
}

/** Human label for a budget band, e.g. "R 500 000 to R 2 000 000". */
export function formatBudgetBand(band: BudgetBand): string {
  if (band.min === undefined && band.max === undefined) return "Not sure yet";
  if (band.min === undefined) return `Under ${formatZAR(band.max!)}`;
  if (band.max === undefined) return `Over ${formatZAR(band.min)}`;
  return `${formatZAR(band.min)} to ${formatZAR(band.max)}`;
}

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Format a date in South African English, e.g. "4 December 2026". */
export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}
