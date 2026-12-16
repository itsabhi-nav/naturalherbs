# Baseline — NaturalHerbs India

**Captured:** 2026-12-01
**Framework:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4
**Rendering:** Static generation (SSG) for all public pages
**Historical hosting assumption:** Vercel. The 2026-12-17 public production response identifies Netlify.
**Domain:** `https://mynaturalherbs.com` (confirmed live 2026-12-01)

## Pre-change state (before this SEO work)

| Area | State |
|---|---|
| `SITE_URL` | Hardcoded in `lib/seo.ts` |
| Per-page Open Graph | Subpages inherited the home OG title/description |
| Per-page Twitter card | Same inheritance problem |
| Canonicals | Present per page |
| Structured data | Organization, WebSite, Person, LocalBusiness ×2, CollectionPage (global), BreadcrumbList, ItemList |
| Sitemap | Included fabricated `lastModified: new Date()` and the `noindex` terms page |
| robots.txt | Wildcard allow + GPTBot/Google-Extended/BingPreview; `host` was full URL |
| llms.txt | Absent |
| Verification meta | Not supported |
| Analytics | None |
| Conversion events | None |
| Cache headers | Icons only; `logo.jpg` and `rochya.jpg` uncached |
| `X-Frame-Options` | Missing |
| Manifest link | File existed but not linked from metadata |
| 404 | Real 404 page, but no dedicated metadata |

## Post-change measured state

| Check | Result |
|---|---|
| `npm run build` | Pass (exit 0) |
| HTML pages generated | 9 (8 routes + `_not-found`) |
| Unique titles | 9 |
| Unique meta descriptions | 9 |
| Descriptions over 160 chars | 0 |
| Per-page OG image | Present on all pages |
| Per-page Twitter image | Present on all pages |
| Canonicals | Correct and self-referencing |
| JSON-LD blocks | 25, `JSON.parse` clean, 0 errors |
| Schema types | Organization, WebSite, Person, LocalBusiness, CollectionPage, ContactPage, WebPage, BreadcrumbList, ItemList |
| sitemap.xml | 7 URLs; no `lastmod`; no noindex terms page |
| robots.txt | Valid; `Host` + `Sitemap`; search + retrieval bots allowed |
| llms.txt | Generated (200) |
| manifest.webmanifest | Linked + served |
| Local status check | `/`, product pages, contact, terms, robots, sitemap, llms, OG image → 200; unknown → 404 |
| Cache header (`logo.jpg`) | `public, max-age=604800, stale-while-revalidate=86400` |
| `X-Frame-Options` | `SAMEORIGIN` |

## Known pre-existing issues (not caused by this work)

- No lint script in `package.json`.
- Product images are external Unsplash stock, not owned product photography.
- No public pricing, certificates or testimonials in the content.
- No privacy policy page.
- `npm audit` reports 2 vulnerabilities (1 moderate, 1 high) in dependencies.

## Tooling limitations

- No Search Console, GA4, Bing, Ahrefs/Semrush, Lighthouse CI or CrUX access.
- All keyword volumes, difficulty, traffic and backlink figures are `UNAVAILABLE`.

## 2026-12-17 baseline before edits

- Live home, five catalogs, contact and terms returned 200. Missing route returned 404. HTTP, www and one trailing-slash sample resolved to the canonical HTTPS path in one redirect each.
- The live sitemap contained seven indexable routes. The live terms tag said noindex. The homepage and all interior page H1s had opacity 0 in initial HTML. The shared JSON-LD array lacked a schema.org context.
- The original baseline build passed. Chrome confirmed homepage and soapnut H1 computed opacity 0 with JavaScript disabled on both 390px and 1440px viewports.
- Local lab LCP on the homepage was 4.39 s mobile and 1.85 s desktop. Soapnuts measured 0.75 s and 2.32 s respectively. CLS measured 0 in these four runs. Single local observations, with cold image state and no controlled network profile.
