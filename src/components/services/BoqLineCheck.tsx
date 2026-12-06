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
  "block min-h-12 w-full rounded-md border border-steel-500 bg-charcoal-950 px-4 py-3 font-mono text-base text-white transition-[border-color,box-shadow] duration-200 hover:border-steel-400 focus:border-lime-400/80 focus:shadow-[0_0_0_3px_rgb(194_241_75/0.15)] aria-invalid:border-red-400";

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
    {
      key: "quantity",
      label: `Quantity (${unit})`,
      suffix: unit,
      value: values.quantity,
      number: q,
    },
    { key: "rate", label: "Rate (R)", suffix: `R/${unit}`, value: values.rate, number: r },
    { key: "entered", label: "Entered amount (R)", suffix: "R", value: values.entered, number: e },
  ] as const;

  // Discrepancy meter: the entered amount drawn against the calculated one.
  const scale = valid ? Math.max(Math.abs(correct), Math.abs(e), 1) : 1;
  const correctWidth = valid ? (Math.abs(correct) / scale) * 100 : 0;
  const enteredWidth = valid ? (Math.abs(e) / scale) * 100 : 0;
  const ratio = valid && correct !== 0 ? e / correct : Number.NaN;
  const status = tone === "ok" ? "Line checks" : tone === "warn" ? "Discrepancy" : "Input error";

  return (
    <figure
      className="boq-check overflow-hidden rounded-xl glass text-white"
      aria-labelledby={`${id}-caption`}
      data-state={tone}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/10 bg-charcoal-950/70 px-4 py-3 sm:px-6">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        <figcaption
          id={`${id}-caption`}
          className="font-mono text-xs tracking-widest text-steel-300 uppercase"
        >
          Try a BOQ line check. Change any number.
        </figcaption>
        <span
          aria-hidden="true"
          className={cn(
            "ml-auto flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.16em] uppercase transition-colors duration-300",
            tone === "ok" && "border-lime-400/40 text-lime-400",
            tone === "warn" && "border-amber-400/40 text-amber-400",
            tone === "neutral" && "border-red-400/40 text-red-400",
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              tone === "ok" && "bg-lime-400 shadow-[0_0_8px_1px_rgb(194_241_75/0.7)]",
              tone === "warn" && "bg-amber-400 shadow-[0_0_8px_1px_rgb(245_184_74/0.7)]",
              tone === "neutral" && "bg-red-400",
            )}
          />
          {status}
        </span>
      </div>

      <div className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
        {fields.map((field, index) => (
          <div key={field.key}>
            <label
              htmlFor={`${id}-${field.key}`}
              className="flex items-baseline justify-between gap-2 text-sm font-semibold"
            >
              {field.label}
              <span aria-hidden="true" className="font-mono text-[0.625rem] text-steel-400">
                {["Q", "R", "A"][index]}
              </span>
            </label>
            <div className="group/input relative mt-2">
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
                className={cn(inputClasses, "pr-14")}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs text-steel-400"
              >
                {field.suffix}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* The written formula, with the visitor's own figures. It wraps
          between terms on narrow screens instead of scrolling. */}
      <p
        aria-hidden="true"
        className="mx-4 flex flex-wrap gap-x-[0.6em] gap-y-1 rounded-md border border-white/10 bg-charcoal-950/80 px-4 py-3 font-mono text-xs text-steel-300 sm:mx-6 sm:text-sm [&>span]:whitespace-nowrap"
      >
        <span className="text-steel-500">Q × R =</span>
        {valid ? (
          <>
            <span>
              {formatQuantity(q)} {unit} × {formatZARCents(r)}
            </span>
            <span>
              = <span className="text-lime-300">{formatZARCents(correct)}</span>
            </span>
            <span>
              <span className="text-steel-500">· A = </span>
              <span className={tone === "ok" ? "text-lime-300" : "text-amber-400"}>
                {formatZARCents(e)}
              </span>
            </span>
          </>
        ) : (
          <span className="text-red-400">waiting for valid figures</span>
        )}
      </p>

      <dl className="mt-4 grid grid-cols-1 gap-px border-t border-white/10 bg-white/10 min-[360px]:grid-cols-2 lg:grid-cols-4">
        <div className="bg-charcoal-900/90 p-4 sm:px-6">
          <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-steel-400 uppercase">
            Quantity × rate
          </dt>
          <dd className="mt-1 font-mono text-base font-semibold sm:text-lg">
            {valid ? formatZARCents(correct) : "–"}
          </dd>
        </div>
        <div className="bg-charcoal-900/90 p-4 sm:px-6">
          <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-steel-400 uppercase">
            Entered amount
          </dt>
          <dd className="mt-1 font-mono text-base sm:text-lg">{valid ? formatZARCents(e) : "–"}</dd>
        </div>
        <div className="bg-charcoal-900/90 p-4 sm:px-6">
          <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-steel-400 uppercase">
            Difference
          </dt>
          <dd
            className={cn(
              "mt-1 font-mono text-base sm:text-lg",
              tone === "ok" ? "text-lime-400" : tone === "warn" ? "text-amber-400" : "",
            )}
          >
            {valid ? formatZARCents(Math.abs(difference)) : "–"}
          </dd>
        </div>
        <div className="bg-charcoal-900/90 p-4 sm:px-6">
          <dt className="font-mono text-[0.6875rem] tracking-[0.14em] text-steel-400 uppercase">
            Entered ÷ (Q × R)
          </dt>
          <dd className="mt-1 font-mono text-base sm:text-lg">
            {Number.isFinite(ratio) ? ratio.toFixed(2).replace(".", ",") : "–"}
          </dd>
        </div>
      </dl>

      {/* Discrepancy meter: decorative; the figures above carry the meaning. */}
      <div aria-hidden="true" className="space-y-2 border-t border-white/10 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0 font-mono text-[0.625rem] tracking-[0.14em] text-steel-400 uppercase">
            Q × R
          </span>
          <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/5">
            <span
              className="absolute inset-y-0 left-0 rounded-full bg-lime-400 transition-[width] duration-500 ease-out-expo"
              style={{ width: `${correctWidth}%` }}
            />
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-24 shrink-0 font-mono text-[0.625rem] tracking-[0.14em] text-steel-400 uppercase">
            Entered (A)
          </span>
          <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/5">
            <span
              className={cn(
                "absolute inset-y-0 left-0 rounded-full transition-[width,background-color] duration-500 ease-out-expo",
                tone === "ok" ? "bg-lime-400" : "bg-amber-400",
              )}
              style={{ width: `${enteredWidth}%` }}
            />
          </span>
        </div>
      </div>

      <p
        aria-live="polite"
        className={cn(
          "border-t border-l-4 border-white/10 p-4 font-semibold sm:px-6",
          tone === "warn" && "border-l-amber-400 text-amber-400",
          tone === "ok" && "border-l-lime-400 text-lime-300",
          tone === "neutral" && "border-l-red-400 text-red-400",
        )}
      >
        {verdict}
      </p>
      <p className="border-t border-white/10 bg-charcoal-950/80 p-4 text-sm text-steel-300 sm:px-6">
        {disclaimer} Nothing you enter is sent or saved.
      </p>
    </figure>
  );
}

/** A quantity with South African grouping and a decimal comma, e.g. 1 250,5. */
function formatQuantity(value: number): string {
  const [whole, fraction] = String(Math.abs(value)).split(".");
  const sign = value < 0 ? "-" : "";
  return `${sign}${formatNumber(Number(whole))}${fraction ? `,${fraction}` : ""}`;
}
