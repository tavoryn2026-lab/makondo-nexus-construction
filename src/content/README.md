# Content

All site copy and data lives in this folder as typed TypeScript. Components read
from here and never hard-code text or image paths.

| File                                                              | Holds                                                           | Added in |
| ----------------------------------------------------------------- | --------------------------------------------------------------- | -------- |
| `site.ts`                                                         | Company name, navigation, contact placeholders, disclaimer      | Phase 1  |
| `forms.ts`                                                        | Enquiry form options (services, budget bands in ZAR, timelines) | Phase 1  |
| `home.ts`, `about.ts`, `services.ts`, `projects.ts`, `process.ts` | Page content                                                    | Phase 3  |

Rules:

- Use South African English (colour, programme, organisation, enquire).
- Every project must set `isFictional: true`; the type system enforces it.
- No testimonials, awards, certifications, registrations, client logos or
  invented statistics.
- Format money with `formatZAR()` from `src/lib/format.ts`.
