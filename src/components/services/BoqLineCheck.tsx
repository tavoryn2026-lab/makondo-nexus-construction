"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { formatNumber, formatZARCents, parseAmount } from "@/lib/format";

interface BoqLineCheckProps {
  quantity: number;
  unit: string;
  rateZAR: number;
  enteredZAR: number;
  disclaimer: string;
}

const inputClasses =
  "block min-h-12 w-full border border-charcoal-950/60 bg-white px-4 py-3 font-mono text-base text-charcoal-950 focus:border-charcoal-950 aria-invalid:border-red-700";

/**
 * One BOQ line the visitor can change: quantity times rate against the
 * entered amount. Everything runs in the browser; nothing is sent or saved.
 * Without JavaScript the starting figures and their worked result still
 * show, because the server renders the same values.
 */
export function BoqLineCheck({
  quantity,
  unit,
  rateZAR,
  enteredZAR,
  disclaimer,
}: BoqLineCheckProps) {
  const id = useId();
  const [values, setValues] = useState({
    quantity: formatNumber(quantity),
    rate: String(rateZAR),
    entered: String(enteredZAR),
  });

  const q = parseAmount(values.quantity);
  const r = parseAmount(values.rate);
  const e = parseAmount(values.entered);
  const valid = [q, r, e].every(Number.isFinite);
  const correct = valid ? Math.round(q * r * 100) / 100 : Number.NaN;
  const difference = valid ? Math.round((correct - e) * 100) / 100 : Number.NaN;

  let verdict = "Enter a number in every field to check the line.";
  let tone: "ok" | "warn" | "neutral" = "neutral";
  if (valid && difference === 0) {
    verdict = "The entered amount matches quantity × rate.";
    tone = "ok";
  } else if (valid && difference > 0) {
    verdict = `Amount understated by ${formatZARCents(difference)}.`;
    tone = "warn";
  } else if (valid) {
    verdict = `Amount overstated by ${formatZARCents(-difference)}.`;
    tone = "warn";
  }

  const fields = [
    { key: "quantity", label: `Quantity (${unit})`, value: values.quantity, number: q },
    { key: "rate", label: "Rate (R)", value: values.rate, number: r },
    { key: "entered", label: "Entered amount (R)", value: values.entered, number: e },
  ] as const;

  return (
    <figure className="border border-concrete-200 bg-white" aria-labelledby={`${id}-caption`}>
      <figcaption
        id={`${id}-caption`}
        className="border-b border-concrete-200 p-4 font-mono text-xs tracking-widest text-charcoal-600 uppercase"
      >
        Try a BOQ line check. Change any number.
      </figcaption>
      <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
        {fields.map((field) => (
          <div key={field.key}>
            <label htmlFor={`${id}-${field.key}`} className="text-sm font-semibold">
              {field.label}
            </label>
            <input
              id={`${id}-${field.key}`}
              inputMode="decimal"
              autoComplete="off"
              spellCheck={false}
              maxLength={16}
              value={field.value}
              aria-invalid={Number.isFinite(field.number) ? undefined : true}
              onChange={(event) =>
                setValues((current) => ({ ...current, [field.key]: event.target.value }))
              }
              className={cn(inputClasses, "mt-2")}
            />
          </div>
        ))}
      </div>
      <dl className="grid gap-px border-t border-concrete-200 bg-concrete-200 sm:grid-cols-2">
        <div className="bg-white p-4 sm:px-6">
          <dt className="text-sm text-charcoal-600">Quantity × rate</dt>
          <dd className="mt-1 font-mono text-lg font-semibold">
            {valid ? formatZARCents(correct) : "–"}
          </dd>
        </div>
        <div className="bg-white p-4 sm:px-6">
          <dt className="text-sm text-charcoal-600">Entered amount</dt>
          <dd className="mt-1 font-mono text-lg">{valid ? formatZARCents(e) : "–"}</dd>
        </div>
      </dl>
      <p
        aria-live="polite"
        className={cn(
          "border-t border-l-4 border-concrete-200 p-4 font-semibold sm:px-6",
          tone === "warn" && "border-l-red-700 text-red-800",
          tone === "ok" && "border-l-green-600",
          tone === "neutral" && "border-l-steel-500",
        )}
      >
        {verdict}
      </p>
      <p className="border-t border-concrete-200 bg-concrete-50 p-4 text-sm text-charcoal-600 sm:px-6">
        {disclaimer} Nothing you enter is sent or saved.
      </p>
    </figure>
  );
}
