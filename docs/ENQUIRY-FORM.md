# Contact page message helper

The contact page has a **message helper**: a short form that writes a clear
first message for the visitor to send themselves, on WhatsApp or from their
own email app. This website never receives, sends or stores what is typed.

It replaces the earlier demonstration enquiry form. The company's live site
starts conversations on WhatsApp and by email, so the helper fits how the
business already works, and it needs no email service, database or secrets.

## What happens to the data

| Step               | What happens                                                                                                                       |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Typing             | Values stay in the form fields in the browser tab. Nothing is saved to cookies, `localStorage` or `sessionStorage`.                |
| Submitting         | `validateEnquiry()` (Zod, in `src/lib/validation.ts`) checks the values in the browser.                                            |
| Errors             | An error summary and inline messages appear. Focus moves to the first field that needs attention.                                  |
| Valid              | `composeEnquiry()` writes the message. It is shown with two links: Open in WhatsApp and Open in my email app.                      |
| Sending            | Only if the visitor follows a link. WhatsApp or their email app opens with the message ready; they choose whether to send it.      |
| Network            | None from this site. There is no server action, API route, `fetch`, email service, database, analytics or third-party script.      |
| Without JavaScript | `method="dialog"` makes a submit do nothing. A notice points to the direct WhatsApp, phone and email links, which work without it. |

The links go only to the company's published WhatsApp number and email
address (`src/content/facts.ts`). Tests check that, and record every request
during a valid message to fail if anything is sent (`tests/e2e/pages.spec.ts`,
`tests/e2e/enquiry-form.spec.ts`, `tests/unit/validation.spec.ts`).

## Fields and rules

| Field                       | Required | Rule                                                                                              |
| --------------------------- | -------- | ------------------------------------------------------------------------------------------------- |
| Your name                   | Yes      | 2 to 100 characters after trimming                                                                |
| Business name               | No       | Up to 120 characters                                                                              |
| What do you need help with? | Yes      | A tender tier, other tender help, business records or something else. Pre-select with `?service=` |
| Tender reference            | No       | Up to 100 characters                                                                              |
| Closing date                | No       | A real calendar date                                                                              |
| What needs checking…        | Yes      | 10 to 1 000 characters, with a live character count                                               |

There is no email or phone field: WhatsApp and email already identify the
sender, so the site never needs to handle contact details. The length limits
are defined once, in `enquiryLimits`, and used both by the validation and by
the inputs' `maxLength` attributes.

## Accessibility

- Every field has a visible label. Required fields are marked with an asterisk and "(required)" for screen readers.
- Hints and errors are linked to their fields with `aria-describedby`, and invalid fields have `aria-invalid`.
- The error summary (`role="alert"`) lists each problem as a link that moves focus to the field.
- The character count is announced only when 100 or fewer characters remain.
- The ready message receives focus. "Edit my message" returns to the form with the values kept.
- axe (WCAG 2.2 AA) runs on the empty, error and ready states.

## Receiving enquiries on the site later

Receiving enquiries directly (like the live site's Zoho form) is **out of
scope** until the owner approves it as a separate phase. It would need:

1. **Where enquiries go:** an email provider, CRM or the existing Zoho Forms account, chosen by the business.
2. **Server-side handling:** a Next.js Server Action that re-runs the same schema on the server.
3. **Abuse protection:** rate limiting and a spam check.
4. **Secrets:** API keys kept in environment variables on the host, never committed to this public repository.
5. **Privacy:** an updated privacy notice with a confirmed privacy contact, a retention period and a POPIA request process.
6. **Tests:** update the "sends nothing" tests to assert exactly one expected request instead.
