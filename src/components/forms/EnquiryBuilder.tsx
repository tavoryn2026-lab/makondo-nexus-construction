"use client";

import { ChevronDown, CircleAlert, Mail, MessageCircle, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import {
  composeEnquiry,
  emailEnquiryLink,
  enquiryFields,
  enquiryLimits,
  serviceFromQuery,
  serviceOptions,
  validateEnquiry,
  whatsappEnquiryLink,
  type EnquiryErrors,
  type EnquiryField,
  type EnquiryValues,
} from "@/lib/validation";

interface EnquiryBuilderProps {
  title: string;
  intro: string;
  privacyNote: string;
  readyTitle: string;
  readyBody: string;
}

const fieldId = (field: EnquiryField) => `enquiry-${field}`;
const errorId = (field: EnquiryField) => `enquiry-${field}-error`;

const controlClasses =
  "block min-h-12 w-full border border-charcoal-950/60 bg-white px-4 py-3 text-base text-charcoal-950 transition-colors placeholder:text-steel-500 hover:border-charcoal-950/60 focus:border-charcoal-950 aria-invalid:border-red-700 aria-invalid:bg-red-50/40";

/** Read every field as a string. */
function readValues(form: HTMLFormElement): EnquiryValues {
  const data = new FormData(form);
  return Object.fromEntries(
    enquiryFields.map((field) => [field, String(data.get(field) ?? "")]),
  ) as EnquiryValues;
}

function focusField(field: EnquiryField) {
  document.getElementById(fieldId(field))?.focus();
}

/**
 * Message helper for the contact page.
 *
 * Privacy by design: values are validated in the browser with Zod and turned
 * into a message the visitor can send from WhatsApp or their own email app.
 * There is no server action, API route, fetch, storage or analytics: this
 * site never receives what is typed. `method="dialog"` means that even
 * without JavaScript a submit goes nowhere; the direct contact links above
 * the form work without JavaScript.
 */
export function EnquiryBuilder({
  title,
  intro,
  privacyNote,
  readyTitle,
  readyBody,
}: EnquiryBuilderProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const readyRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [composed, setComposed] = useState<{ text: string; values: EnquiryValues } | null>(null);
  const [messageLength, setMessageLength] = useState(0);

  // Pre-select a service from links such as /contact?service=small-pricing.
  // The page stays static: the query is read in the browser and only sets the
  // <select>'s value. Unknown values are ignored.
  useEffect(() => {
    const service = serviceFromQuery(window.location.search);
    const select = document.getElementById(fieldId("service"));
    if (service && select instanceof HTMLSelectElement) select.value = service;
  }, []);

  /** Set when the visitor goes back to edit, so focus returns to the form. */
  const focusFormOnShow = useRef(false);

  // Move focus to whichever view just appeared, so keyboard and screen-reader
  // users are not left on an element that is no longer visible.
  useEffect(() => {
    if (composed) {
      readyRef.current?.focus();
    } else if (focusFormOnShow.current) {
      focusFormOnShow.current = false;
      focusField("message");
    }
  }, [composed]);

  const errorEntries = enquiryFields.flatMap((field) =>
    errors[field] ? [{ field, message: errors[field] }] : [],
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = readValues(event.currentTarget);
    const nextErrors = validateEnquiry(values);
    setErrors(nextErrors);
    setAttempted(true);
    const firstInvalid = enquiryFields.find((field) => nextErrors[field]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }
    // Valid: show the message. The form keeps its values (hidden) so the
    // visitor can go back and edit; nothing is sent or stored.
    setAttempted(false);
    setComposed({ text: composeEnquiry(values), values });
  }

  /** After a failed submit, keep errors current as the visitor corrects them. */
  function handleChange(event: FormEvent<HTMLFormElement>) {
    if (attempted) setErrors(validateEnquiry(readValues(event.currentTarget)));
  }

  return (
    <div className="border border-concrete-200 bg-white p-6 sm:p-10">
      <h2 id="enquiry-title" className="text-h2 font-bold">
        {title}
      </h2>
      <p className="mt-3 text-charcoal-600">{intro}</p>
      <p className="mt-6 flex gap-3 border border-dashed border-steel-500 bg-concrete-50 p-4 text-sm">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-orange-700" />
        <span>{privacyNote}</span>
      </p>
      <noscript>
        <p className="mt-4 border-l-4 border-orange-500 bg-concrete-50 p-4 text-sm">
          The message helper needs JavaScript. Please use the WhatsApp, phone or email links on this
          page instead.
        </p>
      </noscript>

      {composed ? (
        <div
          ref={readyRef}
          tabIndex={-1}
          role="region"
          aria-labelledby="enquiry-ready-title"
          className="motion-fade-in mt-8 border border-l-4 border-concrete-200 border-l-orange-500 p-6 sm:p-8"
        >
          <h3 id="enquiry-ready-title" className="text-h3 font-semibold">
            {readyTitle}
          </h3>
          <p className="mt-2 text-sm text-charcoal-600">{readyBody}</p>
          <pre
            aria-label="Your message"
            className="mt-6 overflow-x-auto border border-concrete-200 bg-concrete-50 p-4 font-sans text-sm whitespace-pre-wrap"
          >
            {composed.text}
          </pre>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappEnquiryLink(composed.text)}
              target="_blank"
              rel="noopener noreferrer"
              className={sendLinkClasses}
            >
              <MessageCircle aria-hidden="true" className="size-5" />
              Open in WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={emailEnquiryLink(composed.text, composed.values)} className={sendLinkClasses}>
              <Mail aria-hidden="true" className="size-5" />
              Open in my email app
            </a>
            <Button
              variant="outline"
              onClick={() => {
                focusFormOnShow.current = true;
                setComposed(null);
              }}
            >
              Edit my message
            </Button>
          </div>
        </div>
      ) : null}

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
              ? "There is 1 problem with your message"
              : `There are ${errorEntries.length} problems with your message`}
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
        ref={formRef}
        method="dialog"
        noValidate
        hidden={composed !== null}
        aria-labelledby="enquiry-title"
        onSubmit={handleSubmit}
        onChange={handleChange}
        className="mt-8 grid gap-6 sm:grid-cols-2"
      >
        <Field field="name" label="Your name" required error={errors.name}>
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

        <Field field="business" label="Business name" hint="Optional." error={errors.business}>
          <input
            id={fieldId("business")}
            name="business"
            type="text"
            autoComplete="organization"
            maxLength={enquiryLimits.business}
            {...invalidProps("business", errors, true)}
            className={controlClasses}
          />
        </Field>

        <Field
          field="service"
          label="What do you need help with?"
          required
          error={errors.service}
          className="sm:col-span-2"
        >
          <Select field="service" errors={errors}>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field
          field="tenderReference"
          label="Tender reference"
          hint="Optional."
          error={errors.tenderReference}
        >
          <input
            id={fieldId("tenderReference")}
            name="tenderReference"
            type="text"
            maxLength={enquiryLimits.tenderReference}
            {...invalidProps("tenderReference", errors, true)}
            className={controlClasses}
          />
        </Field>

        <Field field="closingDate" label="Closing date" hint="Optional." error={errors.closingDate}>
          <input
            id={fieldId("closingDate")}
            name="closingDate"
            type="date"
            {...invalidProps("closingDate", errors, true)}
            className={controlClasses}
          />
        </Field>

        <Field
          field="message"
          label="What needs checking, pricing or organising?"
          required
          hint="A short description and any deadline. Please don't include ID numbers, bank details or private client information."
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

        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
          <Button type="submit" size="lg" arrow>
            Write my message
          </Button>
          <p className="text-sm text-charcoal-600">Nothing is sent until you choose to send it.</p>
        </div>
      </form>
    </div>
  );
}

const sendLinkClasses =
  "inline-flex min-h-12 items-center justify-center gap-2 bg-charcoal-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-charcoal-800 focus-visible:bg-charcoal-800";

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
  return (
    <>
      <p
        aria-hidden="true"
        className={cn(
          "mt-2 text-right font-mono text-xs",
          nearLimit ? "font-medium text-red-700" : "text-charcoal-600",
        )}
      >
        {formatNumber(length)} of {formatNumber(limit)} characters
      </p>
      <p aria-live="polite" className="sr-only">
        {nearLimit ? `You have ${formatNumber(remaining)} characters remaining` : ""}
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
  const hasHint = false;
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
