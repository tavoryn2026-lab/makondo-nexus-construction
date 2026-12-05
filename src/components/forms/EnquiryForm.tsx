"use client";

import { ChevronDown, CircleAlert, CircleCheck, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { budgetBands, clientTypes, provinces, timelines } from "@/content/forms";
import { cn } from "@/lib/cn";
import { formatBudgetBand } from "@/lib/format";
import {
  enquiryFields,
  enquiryLimits,
  serviceFromQuery,
  serviceOptions,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/validation";

interface EnquiryFormProps {
  title: string;
  intro: string;
  demoNotice: string;
  successTitle: string;
  successBody: string;
  consent: string;
}

const fieldId = (field: EnquiryField) => `enquiry-${field}`;
const errorId = (field: EnquiryField) => `enquiry-${field}-error`;

const controlClasses =
  "block min-h-12 w-full border border-charcoal-950/60 bg-white px-4 py-3 text-base text-charcoal-950 transition-colors placeholder:text-steel-500 hover:border-charcoal-950/60 focus:border-charcoal-950 aria-invalid:border-red-700 aria-invalid:bg-red-50/40";

/** Read every field as a string; unchecked boxes and unselected radios read as "". */
function readValues(form: HTMLFormElement): Record<EnquiryField, string> {
  const data = new FormData(form);
  return Object.fromEntries(
    enquiryFields.map((field) => [field, String(data.get(field) ?? "")]),
  ) as Record<EnquiryField, string>;
}

function focusField(field: EnquiryField) {
  const element =
    field === "clientType"
      ? document.querySelector<HTMLInputElement>(`input[name="clientType"]`)
      : document.getElementById(fieldId(field));
  element?.focus();
}

/**
 * Demonstration enquiry form.
 *
 * Privacy by design: values are validated in the browser with Zod and then
 * discarded. There is no server action, API route, fetch, storage or
 * analytics. `method="dialog"` means that even without JavaScript a submit
 * goes nowhere.
 */
export function EnquiryForm({
  title,
  intro,
  demoNotice,
  successTitle,
  successBody,
  consent,
}: EnquiryFormProps) {
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [succeeded, setSucceeded] = useState(false);
  const [messageLength, setMessageLength] = useState(0);

  // Pre-select a service from links such as /contact?service=civil-and-structural-works.
  // The page stays static: the query is read in the browser and only sets the
  // <select>'s value. Unknown values are ignored.
  useEffect(() => {
    const service = serviceFromQuery(window.location.search);
    const select = document.getElementById(fieldId("service"));
    if (service && select instanceof HTMLSelectElement) select.value = service;
  }, []);

  /** Set when the visitor starts a new enquiry, so focus returns to the form. */
  const focusFormOnShow = useRef(false);

  // Move focus to whichever view just appeared, so keyboard and screen-reader
  // users are not left on an element that no longer exists.
  useEffect(() => {
    if (succeeded) {
      successRef.current?.focus();
    } else if (focusFormOnShow.current) {
      focusFormOnShow.current = false;
      focusField("name");
    }
  }, [succeeded]);

  const errorEntries = enquiryFields.flatMap((field) =>
    errors[field] ? [{ field, message: errors[field] }] : [],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nextErrors = validateEnquiry(readValues(form));
    setErrors(nextErrors);
    setAttempted(true);
    const firstInvalid = enquiryFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }
    // Valid: show the confirmation and discard everything that was typed.
    form.reset();
    setAttempted(false);
    setSucceeded(true);
  }

  /** After a failed submit, keep errors current as the visitor corrects them. */
  function handleChange(event: FormEvent<HTMLFormElement>) {
    if (attempted) setErrors(validateEnquiry(readValues(event.currentTarget)));
  }

  if (succeeded) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="motion-fade-in border border-l-4 border-concrete-200 border-l-orange-500 bg-white p-6 sm:p-10"
      >
        <CircleCheck aria-hidden="true" className="size-10 text-orange-700" />
        <h2 className="mt-6 text-h2 font-bold">{successTitle}</h2>
        <p className="mt-4 max-w-xl text-charcoal-600">{successBody}</p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => {
            focusFormOnShow.current = true;
            setErrors({});
            setMessageLength(0);
            setSucceeded(false);
          }}
        >
          Start a new enquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="border border-concrete-200 bg-white p-6 sm:p-10">
      <h2 id="enquiry-title" className="text-h2 font-bold">
        {title}
      </h2>
      <p className="mt-3 text-charcoal-600">{intro}</p>
      <p className="mt-6 flex gap-3 border border-dashed border-steel-500 bg-concrete-50 p-4 text-sm">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-orange-700" />
        <span>{demoNotice}</span>
      </p>
      <noscript>
        <p className="mt-4 border-l-4 border-orange-500 bg-concrete-50 p-4 text-sm">
          This demonstration form needs JavaScript to check your answers. Without it, submitting
          does nothing, and nothing is sent either way.
        </p>
      </noscript>

      {errorEntries.length > 0 ? (
        <div
          role="alert"
          aria-labelledby="enquiry-error-summary"
          className="motion-fade-in mt-8 border-2 border-red-700 bg-red-50/60 p-5"
        >
          <h3
            id="enquiry-error-summary"
            className="flex items-center gap-2 font-sans text-base font-semibold text-red-800"
          >
            <CircleAlert aria-hidden="true" className="size-5" />
            {errorEntries.length === 1
              ? "There is 1 problem with your enquiry"
              : `There are ${errorEntries.length} problems with your enquiry`}
          </h3>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-red-800">
            {errorEntries.map(({ field, message }) => (
              <li key={field}>
                <a
                  href={`#${fieldId(field)}`}
                  className="underline underline-offset-4 hover:no-underline"
                  onClick={(event) => {
                    event.preventDefault();
                    focusField(field);
                  }}
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <form
        method="dialog"
        noValidate
        aria-labelledby="enquiry-title"
        onSubmit={handleSubmit}
        onChange={handleChange}
        className="mt-8 grid gap-6 sm:grid-cols-2"
      >
        <Field field="name" label="Full name" required error={errors.name}>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={enquiryLimits.name}
            aria-required="true"
            {...invalidProps("name", errors)}
            className={controlClasses}
          />
        </Field>

        <Field field="email" label="Email address" required error={errors.email}>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={enquiryLimits.email}
            spellCheck={false}
            aria-required="true"
            {...invalidProps("email", errors)}
            className={controlClasses}
          />
        </Field>

        <Field
          field="phone"
          label="Phone number"
          hint="Optional. For example 082 123 4567."
          error={errors.phone}
        >
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={enquiryLimits.phone}
            {...invalidProps("phone", errors, true)}
            className={controlClasses}
          />
        </Field>

        <fieldset
          className="sm:col-span-2"
          aria-describedby={errors.clientType ? errorId("clientType") : undefined}
        >
          <legend className="font-semibold">
            Project type <RequiredMark />
          </legend>
          <ErrorText field="clientType" error={errors.clientType} />
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {clientTypes.map((option) => (
              <label
                key={option.value}
                className={cn(
                  "flex min-h-12 cursor-pointer items-center gap-3 border border-charcoal-950/60 bg-white px-4 py-3 transition-colors hover:border-charcoal-950 has-checked:border-charcoal-950 has-checked:bg-concrete-50",
                  errors.clientType && "border-red-700",
                )}
              >
                <input
                  type="radio"
                  name="clientType"
                  value={option.value}
                  className="size-6 shrink-0 accent-orange-700"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <Field field="service" label="Service needed" required error={errors.service}>
          <Select field="service" errors={errors}>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field field="province" label="Project province" required error={errors.province}>
          <Select field="province" errors={errors}>
            {provinces.map((province) => (
              <option key={province} value={province}>
                {province}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          field="budget"
          label="Indicative budget (ZAR)"
          required
          hint="A rough range helps us suggest the right next step."
          error={errors.budget}
        >
          <Select field="budget" errors={errors}>
            {budgetBands.map((band) => (
              <option key={band.value} value={band.value}>
                {formatBudgetBand(band)}
              </option>
            ))}
          </Select>
        </Field>

        <Field field="timeline" label="Preferred start" required error={errors.timeline}>
          <Select field="timeline" errors={errors}>
            {timelines.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          field="message"
          label="Project details"
          required
          hint="What would you like to build, and where? Please do not include sensitive personal information."
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id={fieldId("message")}
            name="message"
            rows={6}
            maxLength={enquiryLimits.message}
            aria-required="true"
            onInput={(event) => setMessageLength(event.currentTarget.value.length)}
            {...invalidProps("message", errors, true)}
            className={cn(controlClasses, "resize-y")}
          />
          <CharacterCount length={messageLength} limit={enquiryLimits.message} />
        </Field>

        <div className="sm:col-span-2">
          <ErrorText field="consent" error={errors.consent} />
          <label className="mt-1 flex cursor-pointer gap-3 text-sm">
            <input
              id={fieldId("consent")}
              type="checkbox"
              name="consent"
              value="yes"
              aria-required="true"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? errorId("consent") : undefined}
              className="size-6 shrink-0 accent-orange-700"
            />
            <span>
              {consent} <RequiredMark />
            </span>
          </label>
        </div>

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
          <Button type="submit" size="lg" arrow>
            Check my enquiry
          </Button>
          <p className="text-sm text-charcoal-600">Demonstration only: nothing will be sent.</p>
        </div>
      </form>
    </div>
  );
}

function invalidProps(field: EnquiryField, errors: EnquiryErrors, hasHint = false) {
  const describedBy = [
    hasHint ? `${fieldId(field)}-hint` : null,
    errors[field] ? errorId(field) : null,
  ]
    .filter(Boolean)
    .join(" ");
  return {
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": describedBy || undefined,
  };
}

/**
 * Visible "x of 2 000 characters" count. Screen readers are only told about
 * it near the limit, so typing is not interrupted by constant announcements.
 */
function CharacterCount({ length, limit }: { length: number; limit: number }) {
  const remaining = limit - length;
  const nearLimit = remaining <= limit / 10;
  const format = (value: number) => value.toLocaleString("en-ZA");
  return (
    <>
      <p
        aria-hidden="true"
        className={cn(
          "mt-2 text-right font-mono text-xs",
          nearLimit ? "font-medium text-red-700" : "text-charcoal-600",
        )}
      >
        {format(length)} of {format(limit)} characters
      </p>
      <p aria-live="polite" className="sr-only">
        {nearLimit ? `You have ${format(remaining)} characters remaining` : ""}
      </p>
    </>
  );
}

function RequiredMark() {
  return (
    <>
      <span aria-hidden="true" className="text-red-700">
        *
      </span>
      <span className="sr-only">(required)</span>
    </>
  );
}

function ErrorText({ field, error }: { field: EnquiryField; error?: string }) {
  if (!error) return null;
  return (
    <p id={errorId(field)} className="mt-2 flex items-start gap-2 text-sm font-medium text-red-700">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>
        <span className="sr-only">Error: </span>
        {error}
      </span>
    </p>
  );
}

function Field({
  field,
  label,
  hint,
  required,
  error,
  className,
  children,
}: {
  field: EnquiryField;
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={fieldId(field)} className="font-semibold">
        {label} {required ? <RequiredMark /> : null}
      </label>
      {hint ? (
        <p id={`${fieldId(field)}-hint`} className="mt-1 text-sm text-charcoal-600">
          {hint}
        </p>
      ) : null}
      <ErrorText field={field} error={error} />
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Select({
  field,
  errors,
  children,
}: {
  field: EnquiryField;
  errors: EnquiryErrors;
  children: ReactNode;
}) {
  const hasHint = field === "budget";
  return (
    <div className="relative">
      <select
        id={fieldId(field)}
        name={field}
        defaultValue=""
        aria-required="true"
        {...invalidProps(field, errors, hasHint)}
        className={cn(controlClasses, "appearance-none pr-12")}
      >
        <option value="" disabled>
          Select an option
        </option>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-charcoal-600"
      />
    </div>
  );
}
