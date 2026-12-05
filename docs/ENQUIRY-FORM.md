# Enquiry form

The contact page has a **demonstration-only** enquiry form. It shows how a real
enquiry form would look and behave, but no information ever leaves the
visitor's browser.

## What happens to the data

| Step               | What happens                                                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Typing             | Values stay in the form fields in the browser tab. Nothing is saved to cookies, `localStorage` or `sessionStorage`.                   |
| Submitting         | `validateEnquiry()` (Zod, in `src/lib/validation.ts`) checks the values in the browser.                                               |
| Errors             | An error summary and inline messages appear. Focus moves to the first field that needs attention.                                     |
| Success            | The form is cleared and a confirmation explains that nothing was sent. The values are discarded.                                      |
| Network            | None. There is no server action, API route, `fetch`, email service, database, analytics or third-party script.                        |
| Without JavaScript | `method="dialog"` makes a submit do nothing, so values cannot be sent as a page request. A notice explains that JavaScript is needed. |

Browser tests check these behaviours on every run. One records every request during a valid
submission and fails if anything other than Next.js page prefetches or static
assets is requested. Others check storage and cookies, and the no-JavaScript
behaviour (`tests/e2e/pages.spec.ts`, `tests/e2e/enquiry-form.spec.ts`).

## Fields and rules

| Field             | Required | Rule                                                                                          |
| ----------------- | -------- | --------------------------------------------------------------------------------------------- |
| Full name         | Yes      | 2 to 100 characters after trimming                                                            |
| Email address     | Yes      | Valid email format, up to 254 characters                                                      |
| Phone number      | No       | South African format: `082 123 4567`, `011 555 0123`, `+27 82 123 4567` or `+27 (0)82 …`      |
| Project type      | Yes      | Residential or commercial                                                                     |
| Service needed    | Yes      | One of the six services or "Not sure yet". Can be pre-selected with `/contact?service=<slug>` |
| Project province  | Yes      | One of the nine provinces                                                                     |
| Indicative budget | Yes      | One of the rand bands in `src/content/forms.ts`                                               |
| Preferred start   | Yes      | One of the timeline options                                                                   |
| Project details   | Yes      | 20 to 2 000 characters, with a live character count                                           |
| Consent           | Yes      | Checkbox confirming that the visitor understands that this is a demonstration form            |

The length limits are defined once, in `enquiryLimits`, and are used both by the
validation and by the inputs' `maxLength` attributes. The rules are
unit-tested in `tests/unit/validation.spec.ts` (`pnpm test:unit`).

## Accessibility

- Every field has a visible label. Required fields are marked with an asterisk and "(required)" for screen readers.
- Hints and errors are linked to their fields with `aria-describedby`, and invalid fields have `aria-invalid`.
- The error summary (`role="alert"`) lists each problem as a link that moves focus to the field.
- The character count is announced only when 200 or fewer characters remain.
- The success message receives focus. "Start a new enquiry" returns focus to the first field.
- axe (WCAG 2.2 AA) runs on the empty, error and success states.

## POPIA wording

The consent text shows how a real South African business would explain its use of
personal information under the Protection of Personal Information Act (POPIA).
It is demonstration content. A real business would need its own privacy notice,
which must name the responsible party, the purpose, how long data is kept, and how to
request access or deletion. Its legal adviser should review that notice.

## Making it a real form later

Sending enquiries is **out of scope** until it is approved as a separate phase.
It would need decisions and work that this demo deliberately avoids:

1. **Where enquiries go:** an email provider or CRM, chosen and paid for by the business.
2. **Server-side handling:** a Next.js Server Action that re-runs the same
   `enquirySchema` on the server. Never trust browser validation alone.
3. **Abuse protection:** rate limiting and a spam check such as a honeypot or CAPTCHA.
4. **Secrets:** API keys kept in environment variables on the host, never committed to this public repository.
5. **Privacy:** a published privacy notice, a data retention period, and a
   process for access and deletion requests under POPIA.
6. **Tests:** update the "sends nothing" tests to assert exactly one expected request instead.
