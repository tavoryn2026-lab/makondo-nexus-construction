import type { BudgetBand } from "@/types/content";

const LOCALE = "en-ZA";

const zarFormatter = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "ZAR",
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

/**
 * Format a whole-rand amount in South African style, e.g. 2500000 → "R 2 500 000".
 * Intl emits non-breaking spaces, so the amount never wraps across lines.
 */
export function formatZAR(amount: number): string {
  return zarFormatter.format(amount);
}

/** Short form for large figures, e.g. 12400000 → "R12,4 million". */
export function formatZARCompact(amount: number): string {
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const text = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 1 }).format(millions);
    return `R${text} million`;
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
