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

const dateFormatter = new Intl.DateTimeFormat(LOCALE, {
  day: "numeric",
  month: "long",
  year: "numeric",
});

/** Format a date in South African English, e.g. "4 December 2026". */
export function formatDate(date: Date): string {
  return dateFormatter.format(date);
}
