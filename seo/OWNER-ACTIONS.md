# Owner Actions — NaturalHerbs India

**Date:** 2026-12-01
These steps need account access or human approval. Nothing here is claimed as done.

## 1. Confirm the production domain (P0)

The code falls back to `https://natural-herbs.in` and `.env.example` uses it. If the live domain is different (for example a Vercel preview domain or a new brand domain), set it before launch:

1. Vercel → Project → Settings → Environment Variables.
2. Add `NEXT_PUBLIC_SITE_URL = https://your-real-domain.com` (no trailing slash).
3. Redeploy.
4. Verify canonical tags, `sitemap.xml`, `robots.txt` and OG image URLs all use the new domain.

Do not change the domain after launch without adding 301 redirects for every old URL.

## 2. Google Search Console (P0)

1. Open [search.google.com/search-console](https://search.google.com/search-console).
2. **Add property → Domain →** your domain.
3. Verify with a DNS TXT record (preferred), or copy the HTML tag into `GOOGLE_SITE_VERIFICATION` in Vercel env and redeploy.
4. **Indexing → Sitemaps →** submit `sitemap.xml`.
5. **URL Inspection →** request indexing for:
   - `https://natural-herbs.in/`
   - `/herbal-extracts`
   - `/soapnuts`
   - `/raw-herbs`
   - `/oils`
   - `/henna`
   - `/contact`
6. After 2–3 days check: Pages, Sitemaps, Enhancements (Breadcrumbs, Products), Core Web Vitals.

## 3. Bing Webmaster Tools (P1)

1. Open [bing.com/webmasters](https://www.bing.com/webmasters).
2. **Import from Google Search Console** (one click copies verification + sitemap).
3. Optional: set `BING_SITE_VERIFICATION` in Vercel env.

## 4. Google Analytics 4 (P1)

1. Create a GA4 property and copy the Measurement ID (`G-XXXXXXXXXX`).
2. Vercel → Environment Variables → `NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX`.
3. Redeploy. The loader is already wired; it loads nothing until this exists.
4. Events already instrumented:
   - `contact_submit` (form submitted, includes product interest)
   - `whatsapp_click`
   - `email_click`
   - `phone_click`
   - `outbound_click`
   - `download`
5. Mark `contact_submit` as a conversion in GA4.
6. Add a consent step if legal review (DPDP/GDPR) requires it.

## 5. Google Business Profile (P1 — local)

1. Create/claim a profile for **NaturalHerbs**, Faridabad.
2. Use the exact NAP already on the site:
   - C-9 Dayal Bagh, Dayal Bagh Colony, Faridabad, Haryana, India
   - +91 8285330983 · naturalherbs555@gmail.com
3. Add the website, business hours and real photos.
4. Keep NAP identical on the site, GBP and directories.
5. Repeat only if the Canada office is a real, staffed location.

## 6. Legal and trust pages — Requires approval (P1)

1. **Privacy policy**: what the enquiry form collects (name, email, phone, product interest, message), why, retention, who can access it, how to request deletion, analytics/cookies.
2. **Certifications**: publish only certificates that are real and current. Do not add certificate numbers, organic logos or GMP claims without proof.
3. **Real testimonials/case studies**: only with customer permission. Do not invent ratings or review counts.

## 7. Content work (P1–P2)

See `seo/CONTENT-GAP-ANALYSIS.md`. Highest value first:

- Soapnut grade/specification detail.
- Extract-level detail (part used, standardization, application) where confirmed.
- Quality & documentation page (COA, MSDS, packing, sampling).
- Foxnuts: proper page or remove the mailto-only card.
- Explainer articles (standardized extracts, henna vs indigo, supplier checklist).

## 8. Images (P2)

- Replace Unsplash stock with real product and facility photography.
- Add real alt text and keep `next/image` dimensions.
- Real photos will also make an image sitemap worthwhile later.

## 9. Staging / preview protection (P2 — Vercel)

Vercel preview deployments can be indexed if they are public. In Vercel:

1. Project → Settings → Deployment Protection, or
2. Add a `robots.txt`/header rule for preview environments, or
3. Keep previews private.

Confirm production stays indexable.

## 10. Backlinks / digital PR (P3 — approval required)

See `seo/BACKLINK-OPPORTUNITIES.md`. No outreach has been sent. Approve targets before contacting anyone. Never buy links.

## 11. Monitoring cadence

- **Weekly:** indexing errors, broken links, deploy status.
- **Monthly:** Search Console queries/pages, CTR, CWV, conversions, competitor changes.
- **Quarterly:** full audit, keyword review, content refresh, backlink review.
- Use `seo/MONTHLY-SEO-REPORT-TEMPLATE.md`; never fill unavailable metrics — write `n/a`.
