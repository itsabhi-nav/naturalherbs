# SEO Research — NaturalHerbs India

## Re-audit on 2026-12-17

**Tier B.** Public HTTP crawl and query samples. Verified with high confidence: new site serves seven canonical product, home and contact URLs with HTTP 200, via Netlify. The old site's homepage serves a self-canonical 200, matches the current business phone and has a sitemap for the five matching product categories. The public search sample surfaced the old soapnut page. Google's index coverage, ranking positions, traffic, demand, CPC, difficulty and backlinks are unavailable. Public search samples do not settle indexing status.

The current priority audiences are wholesale brands, formulators and importers sourcing from India, including export buyers. Use English India/export wording across the existing pages. The Faridabad and Cambridge offices support buyer verification and contact rather than city-specific landing pages. Product inquiries, samples and quote requests are the commercial goals.

- Primary opportunity: bulk soapnut shells and reetha liquid extract. Competing supplier pages confirm buyers are served with botanical name, use case, sample options and documentation.
- Second opportunity: standardized herbal extracts from India. Competitor catalogs show why compound, assay and grade fields matter.
- Public sources inspected 2026-12-17: [legacy sitemap](https://natural-herbs.in/sitemap.website.xml), [legacy soapnuts](https://natural-herbs.in/soapnuts), [IndoOils Reetha liquid extract](https://www.indooils.com/reetha-liquid-extract-soap), [Sunita Reetha shell exports](https://www.sunitaexports.com/products/herbs-botanicals/reetha-soapnut/) and [Sabinsa standardized extracts](https://sabinsa.com/product/standardized-phyto-extracts).

---

**Date:** 2026-12-01
**Research tier:** B — live web access (public SERPs and competitor sites), no Search Console / GA4 / Bing / keyword-tool access.

## 1. Business discovery (from the codebase and on-site content)

| Item | Finding | Source |
|---|---|---|
| Business name | NaturalHerbs (also written "NaturalHerbs India" / "NaturalHerbs Global") | `lib/data.ts`, `lib/seo.ts` |
| Industry | Botanical ingredients, herbal extracts, raw herbs, essential oils, soapnuts, henna/indigo | `lib/data.ts`, product pages |
| Model | B2B wholesale manufacturer / exporter, plus private-label and custom packing | product copy |
| Established | 2005 | `lib/data.ts` (`BRAND.estd`) |
| Locations | India HQ: C-9 Dayal Bagh, Faridabad, Haryana. Canada office: Cambridge, Ontario | `lib/data.ts` |
| Markets | Site claims 80+ countries; names USA, Europe, UK, Japan, UAE, Australia | home page, `lib/data.ts` |
| Audience | Supplement brands, cosmetics/personal-care formulators, Ayurvedic product makers, importers/distributors | product pages |
| Conversion goals | Enquiry (email/WhatsApp), sample/quote requests, COA/MSDS requests | `ContactForm`, CTA bands |
| Languages | English only | content |

**On-site claims that are not independently verified:** "80+ countries", "100+ T exported yearly", "90% buyer retention", "largest supplier of soapnuts", certification claims. These are the business's own statements; this work does not repeat them as verified facts.

## 2. What the business sells and why a buyer should care

NaturalHerbs supplies botanical raw materials and standardized extracts to brands that need consistent quality, export documentation and repeatable supply. The strongest honest differentiators visible on the site are: a 2005 founding date, two real offices (India + Canada), a broad catalog (60 extracts, 24 raw herbs, 19 oils), soapnut specialization, and stated COA/MSDS support.

## 3. Current SEO implementation (pre-change)

- Next.js 15 App Router, fully static.
- `lib/seo.ts` held a hardcoded `SITE_URL` and global schema graph.
- Product pages had unique titles/descriptions/canonicals, but **no per-page Open Graph or Twitter metadata** — subpages inherited the home copy.
- Sitemap contained fabricated `lastModified` dates and a `noindex` page.
- No `llms.txt`, no analytics, no verification meta support, limited caching headers.

## 4. Technical strengths

- Static HTML for every public page → content is crawlable without JavaScript.
- Real canonical URLs, breadcrumbs, LocalBusiness/Organization schema already existed.
- `next/image` with AVIF/WebP and explicit dimensions.
- Security headers already present.

## 5. Technical weaknesses found

| Weakness | Impact | Fixed? |
|---|---|---|
| Subpages inherited home OG/Twitter copy | Poor social/AI previews | Yes |
| Fabricated sitemap `lastmod` | Wastes crawl trust signals | Yes |
| `noindex` terms page inside sitemap | Inconsistent indexing signals | Yes |
| `host` in robots was a full URL | Spec expects a hostname | Yes |
| No `llms.txt` | No AI-oriented summary | Yes (optional) |
| No analytics / conversion events | No measurement | Yes (env-gated) |
| `logo.jpg` / `rochya.jpg` uncached | Repeat-visit performance | Yes |
| No `X-Frame-Options` | Minor hardening | Yes |
| Manifest not linked in metadata | Installability signal | Yes |

## 6. Sources and confidence

| Source | Retrieved | Confidence | Used for |
|---|---|---|---|
| `mynaturalherbs.com` public pages (via repo content + SERP snippet) | 2026-12-01 | High | Business facts, product catalog |
| Public SERP results for "herbal extracts manufacturer exporter India" | 2026-12-01 | Medium | Competitor set |
| Public SERP results for "soapnut exporter India" | 2026-12-01 | Medium | Competitor set |
| Codebase (`lib/`, `app/`, `components/`) | 2026-12-01 | High | Technical audit |

## 7. Limitations

- No keyword volumes, difficulty, CPC, traffic, ranking or backlink data. All such values are `UNAVAILABLE`.
- The production domain is confirmed as `https://mynaturalherbs.com` (live canonical/sitemap verified 2026-12-01). Hosting account access was not available.
- Certifications, prices and customer logos are not shown on the site, so no claims were added.
