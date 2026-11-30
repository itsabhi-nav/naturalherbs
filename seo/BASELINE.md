# Baseline — NaturalHerbs India

**Captured:** 2026-12-01
**Framework:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4
**Rendering:** Static generation (SSG) for all public pages
**Hosting hint:** Vercel (README + `.env.example`); no `netlify.toml` in repo
**Domain:** `https://natural-herbs.in` (from existing canonical + `.env.example`)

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
