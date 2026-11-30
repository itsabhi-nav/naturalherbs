# Implementation Report — NaturalHerbs India

**Date:** 2026-12-01
**Scope:** Full SEO / GEO / AEO pass on the existing Next.js 15 site, mirroring the Samvad implementation.

## 1. Summary

All indexable pages now have unique titles, descriptions, self-referencing canonicals, per-page Open Graph/Twitter cards, accurate JSON-LD, and a clean sitemap/robots pair. Analytics hooks are env-gated and ready for a GA4 ID. No design, URL or functional changes were made.

## 2. Files changed

| File | Change |
|---|---|
| `lib/seo.ts` | Env-driven `SITE_URL`/`SITE_HOST`; `pageMetadata()` helper with per-page OG/Twitter image; `Person` director node; enriched `Product` items; `collectionPage()`; `webPage()` |
| `app/layout.tsx` | Verification meta (Google/Bing env), manifest link, `applicationName`, `Analytics` + `AnalyticsEvents` |
| `app/robots.ts` | Search + AI retrieval bots; `host` now hostname; training-crawler policy documented |
| `app/sitemap.ts` | Removed fabricated `lastModified`; removed `noindex` terms page; 7 canonical URLs |
| `app/llms.txt/route.ts` | New optional AI summary (facts already on site) |
| `app/not-found.tsx` | Dedicated metadata, `noindex` |
| `app/herbal-extracts/page.tsx` | `pageMetadata()`, `CollectionPage` |
| `app/raw-herbs/page.tsx` | `pageMetadata()`, `CollectionPage` |
| `app/oils/page.tsx` | `pageMetadata()`, `CollectionPage` |
| `app/soapnuts/page.tsx` | `pageMetadata()`, `CollectionPage` |
| `app/henna/page.tsx` | `pageMetadata()`, `WebPage` |
| `app/contact/page.tsx` | `pageMetadata()`; corrected ContactPage description |
| `app/terms-conditions/page.tsx` | `pageMetadata()` + `noindex` retained |
| `components/ContactForm.tsx` | `contact_submit` conversion event |
| `components/Analytics.tsx` | New env-gated GA4 loader |
| `components/AnalyticsEvents.tsx` | New global click tracking |
| `lib/analytics.ts` | New `track()` helper |
| `next.config.ts` | `X-Frame-Options`; cache headers for `logo.jpg`, `rochya.jpg` |
| `seo/*` | All research, strategy and owner documents |

## 3. Before vs after

| Check | Before | After |
|---|---|---|
| Per-page OG title/description | Subpages used home copy | Unique on every page |
| Per-page OG image | Only home | All pages |
| Per-page Twitter image | Only home | All pages |
| Unique titles / descriptions | 7 / 7 (but OG duplicated) | 9 / 9 |
| Descriptions > 160 chars | 5 | 0 |
| Sitemap `lastmod` | Fabricated `new Date()` | Omitted |
| Sitemap includes noindex page | Yes | No |
| robots `host` | Full URL | Hostname |
| llms.txt | Missing | 200 OK |
| Manifest linked | No | Yes |
| Verification meta support | No | Google + Bing env |
| Analytics | None | GA4 loader + 6 events |
| JSON-LD blocks | 22 | 25, 0 parse errors |
| `X-Frame-Options` | Missing | `SAMEORIGIN` |
| `logo.jpg` cache | Default | `max-age=604800, swr=86400` |

## 4. Validation results

| Test | Command / method | Result |
|---|---|---|
| Production build | `npm run build` | Pass, exit 0 |
| Type-check | `next build` (TS) | Pass |
| HTML pages | `.next/server/app` walk | 9 files |
| Unique titles | build output | 9 unique |
| Unique descriptions | build output | 9 unique, max 159 chars |
| OG image present | build output | 9/9 |
| Twitter image present | build output | 9/9 |
| Canonicals | build output | Correct per page |
| JSON-LD parse | `JSON.parse` on every block | 25 blocks, 0 errors |
| Sitemap | `next start` + file | 200, 7 URLs |
| robots.txt | `next start` + file | 200, valid |
| llms.txt | `next start` | 200 |
| manifest | `next start` | 200 |
| Unknown URL | `next start` | HTTP 404 |
| Static cache header | `curl -I /logo.jpg` | Present |
| Security header | `curl -I /` | `X-Frame-Options: SAMEORIGIN` |

## 5. Structured data now emitted

- `Organization`, `WebSite`, `Person` (director), `LocalBusiness` ×2 (India + Canada)
- `CollectionPage` (global + each catalog), `WebPage` (henna), `ContactPage`
- `BreadcrumbList` on all inner pages
- `ItemList` of `Product` for extracts, raw herbs, oils, soapnuts

No `FAQPage`, `HowTo`, `Review`, `AggregateRating`, price or certification schema was added because matching visible content does not exist. Inventing it would violate the no-fabrication rule.

## 6. Risks and things to watch

- The domain is confirmed live at `https://mynaturalherbs.com` (canonical, sitemap, robots verified 2026-12-01). If it ever changes, set `NEXT_PUBLIC_SITE_URL` before launch; changing after indexing requires 301s.
- `terms-conditions` is `noindex` but still linked in the footer; that is intentional (users need it, search engines don't).
- `SmartImage` falls back to `picsum.photos` if an Unsplash image fails. That keeps layout stable but can show a random image; replacing stock with real photos is recommended.
- `npm audit` reports 2 dependency vulnerabilities (pre-existing, unrelated to this work).

## 7. Not done / blocked

- Search Console, GA4 and Bing connections (account access).
- Real GA4 measurement ID and verification tokens.
- Privacy policy and certification claims (owner/legal approval).
- Real product photography.
- Lighthouse / CrUX measurement (needs deployed URL).
- Backlink outreach (needs approval).
- Image sitemap (no owned product images yet).
