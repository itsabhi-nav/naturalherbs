# Conversion Optimization Plan — NaturalHerbs India

**Date:** 2026-12-01
**Goal:** turn qualified B2B visitors into enquiries (email, WhatsApp, phone). No dark patterns.

## 1. Current journey

1. Visitor lands on home or a catalog page.
2. Sees product copy, benefits and trust claims.
3. CTA options: `Contact us` / `Talk to us` / WhatsApp float / catalogue CTAs.
4. Contact page offers WhatsApp, email, Canada phone and a mailto enquiry form.

## 2. Friction points observed

| Point | Issue | Recommendation |
|---|---|---|
| Enquiry form | Uses `mailto:`; depends on a configured email client | Add a server-side form (Resend/Formspree) when ready; keep mailto fallback |
| Form fields | Product dropdown is good; no quantity/destination | Add optional "quantity" and "destination market" fields |
| Trust | Certifications mentioned but not shown | Publish real certificates or remove the claim |
| Product depth | One line per extract | Add part used, standardization, applications where confirmed |
| Pricing | No public pricing | Add "request a quote" clarity instead of hiding it |
| Response promise | "within 24 hours" | Keep only if true; otherwise soften |

## 3. CTA improvements (low risk)

- Repeat a primary CTA at the end of each catalog page (already present via `CtaBand`).
- Make the WhatsApp CTA specific: "Send your spec on WhatsApp" instead of a generic label.
- On mobile, ensure the WhatsApp float does not cover the form submit button.
- Add a short "What happens next" line near the form: reply time, what to include.

## 4. Form improvements

- Add optional `quantity` and `destination` fields.
- Show a clear success state (already present).
- Track `enquiry_email_draft` with product interest (already wired).
- If a backend is added, validate server-side and send an auto-acknowledgement.

## 5. Trust improvements

- Real photos of product, packing and facility.
- Real certifications with dates.
- A short quality/documentation page.
- Named contact person and both offices (already present).

## 6. Measurement

| KPI | Source | Baseline |
|---|---|---|
| Email draft rate (`enquiry_email_draft` / sessions) | GA4 | n/a until GA4 is connected |
| WhatsApp clicks | GA4 `whatsapp_click` | n/a |
| Email/phone clicks | GA4 `email_click`, `phone_click` | n/a |
| Bounce / engagement | GA4 | n/a |
| Landing-page conversion | GA4 | n/a |

## 7. Testing rules

- Test one change at a time where traffic allows.
- Do not claim lift without enough data; write `inconclusive` when the sample is small.
- Never trade trust for conversion (no fake urgency, no fake stock counters, no invented reviews).
