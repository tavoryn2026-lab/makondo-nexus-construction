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

/**
 * Rand amount with cents and a decimal comma, e.g. 10200 → "R 10 200,00" and
 * -9180.5 → "-R 9 180,50". Used where BOQ arithmetic needs cents.
 */
export function formatZARCents(amount: number): string {
  const cents = Math.round(Math.abs(amount) * 100);
  const sign = amount < 0 && cents > 0 ? "-" : "";
  const rand = Math.floor(cents / 100);
  return `${sign}R\u00a0${formatNumber(rand)},${String(cents % 100).padStart(2, "0")}`;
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

/** Parse "1 020,50", "1020.50" or "1,020.50" style input; NaN when unusable. */
export function parseAmount(raw: string): number {
  const compact = raw.replace(/[\s R]/g, "");
  if (compact === "") return Number.NaN;
  // A comma followed by one or two digits at the end is a decimal comma.
  const normalised = /,\d{1,2}$/.test(compact)
    ? compact.replace(/\./g, "").replace(",", ".")
    : compact.replace(/,/g, "");
  return /^-?\d+(\.\d+)?$/.test(normalised) ? Number(normalised) : Number.NaN;
}
