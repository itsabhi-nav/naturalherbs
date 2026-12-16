# Content Gap Analysis — NaturalHerbs India

## 2026-12-17 implementation and next evidence

- Completed locally: one buyer guide covering quote requirements, samples and the difference between COA and SDS. It links to each product catalog and is discoverable from contact and the footer.
- Completed locally: soapnut format-selection answer, wholesale content for extracts, herbs and oils, and clearer bulk henna/indigo positioning.
- Requires human approval: publish actual grade-specific assays, method, product photography and redacted specification examples, then consider a dedicated reetha liquid extract page if it can serve distinct intent and have enough original data.
- Recommended: prioritize specification updates using incoming enquiries and Search Console queries. Keep the existing foxnut enquiry path until the owner confirms enough product information for a distinct page.

---

**Date:** 2026-12-01
**Rule:** only recommend pages that are genuinely useful and non-duplicative. Nothing here was auto-published.

## 1. Existing coverage

| Page | Covers | Status |
|---|---|---|
| `/` | Brand, story, product range, trust | Strong |
| `/herbal-extracts` | 60 extracts with actives + benefit | Good, thin per item |
| `/raw-herbs` | 24 herbs with Latin name + copy | Good |
| `/oils` | 19 oils with Latin name + note | Good |
| `/soapnuts` | Services, legacy, concentrates | Strongest page |
| `/henna` | Henna + indigo benefits | Good |
| `/contact` | Channels, offices, form | Good |
| `/terms-conditions` | Order/payment/shipping terms | Adequate (noindex) |

## 2. Recommended additions (priority order)

### P1 — Product depth (highest business value)
1. **Soapnut grade & specification block** on `/soapnuts`: shells, liquid extract, soft extract, dry extract, saponin ranges, packing options. Use only confirmed specs.
2. **Extract detail pattern** on `/herbal-extracts`: for each extract, add "part used", "standardization", "typical application" where known. Do not invent assay values.
3. **Foxnuts page**: currently only a mailto link in the signature range. If foxnuts are a real product line, a proper page is justified; otherwise remove the mailto-only card.

### P1 — Trust and documentation
4. **Quality & documentation page** (`/quality` or a section on `/contact`): COA, MSDS, packing, shipping, sampling process. No certificate numbers unless real.
5. **Certifications block**: only the certificates the business can actually show. This is `Requires human approval`.

### P2 — AEO / informational
6. **"Standardized herbal extracts explained"** guide: extract vs powder, standardization, actives.
7. **"Henna vs indigo"** explainer: how the two are used together, what to expect.
8. **"How to evaluate a botanical supplier"** checklist: documentation, consistency, traceability.
9. **"What is a COA and why it matters"** short explainer.

Each guide must link to the matching catalog page and must not duplicate its intent.

### P3 — Optional
10. **Case studies** only when real, permissioned examples exist.
11. **Real product photography** to replace Unsplash stock (also improves image search and trust).

## 3. Explicitly rejected

| Idea | Reason |
|---|---|
| City landing pages | No real local presence beyond Faridabad; would be doorway spam |
| Fake FAQ blocks | No genuine questions collected yet |
| "Top 10 manufacturer" listicles | Would require unverifiable claims |
| Invented testimonials/ratings | Prohibited |
| Price comparison pages | No confirmed public pricing |
| Thin pages for every single extract | Would create dozens of near-duplicate pages |

## 4. Success signals to watch (once GSC is connected)

- Queries landing on catalog pages that are not the primary keyword.
- Pages with impressions but low CTR (title/description opportunity).
- AI referral traffic to catalog pages.
- Email draft rate per page (GA4 event `enquiry_email_draft`).
