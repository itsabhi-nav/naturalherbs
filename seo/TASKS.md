# SEO TASKS — NaturalHerbs India

**Updated:** 2026-12-17
Legend — Status: Completed · Partially completed · Recommended · Requires external access · Requires human approval · Not applicable
Priority: P0 (blocks indexing / high impact, low effort) → P3 (nice to have)

## Technical SEO

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T01 | 2 | Unique title + meta description per page | P0 | H | L | Completed | `lib/seo.ts` `pageMetadata()`, all page files | 8/8 indexable pages unique, descriptions 146–157 chars |
| T02 | 2 | Self-referencing canonical URLs | P0 | H | L | Completed | `lib/seo.ts` | Verified in built HTML |
| T03 | 2 | hreflang | P0 | — | — | Not applicable | — | Single-language site (`en`) |
| T04 | 2 | XML sitemap with only canonical, indexable URLs | P0 | H | L | Completed | `app/sitemap.ts` | 8 URLs; `/terms-conditions` excluded |
| T05 | 2 | Honest `lastmod` | P1 | M | L | Completed | `app/sitemap.ts` | Omitted; no reliable per-page dates exist |
| T06 | 2 | robots.txt valid with sitemap reference | P0 | H | L | Completed | `app/robots.ts` | Production origin comes from build configuration. |
| T07 | 2 | AI crawler policy | P1 | M | L | Completed | `app/robots.ts` | GPTBot blocked; OAI-SearchBot allowed on public URLs |
| T08 | 2 | Web app manifest | P2 | L | L | Completed | `app/manifest.ts` + layout link | |
| T09 | 2 | llms.txt | P2 | L | L | Completed | `app/llms.txt/route.ts` | Optional convention; not a ranking signal |
| T10 | 2 | Custom 404 returns real 404 | P1 | M | L | Completed | `app/not-found.tsx` | Verified `404` locally |
| T11 | 2 | Security headers + remove `X-Powered-By` | P1 | M | L | Completed | `next.config.ts` | Added `X-Frame-Options: SAMEORIGIN` |
| T12 | 2 | Static asset caching | P2 | M | L | Completed | `next.config.ts` | `logo.jpg`, `rochya.jpg`; icons already immutable |
| T13 | 2 | Faceted / query-param crawl traps | P1 | M | L | Not applicable | — | No faceted navigation or search params |
| T14 | 2 | Staging / preview protection | P2 | M | M | Requires external access | — | Netlify preview header passes locally; deployed preview confirmation requires access. |
| T15 | 2 | www/non-www + trailing-slash consistency | P1 | M | L | Completed | — | Production apex, www, HTTP and trailing-slash redirects verified publicly. |

## On-page SEO

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T20 | 2 | Single H1 per page | P0 | H | L | Completed | All pages | Existing structure already correct |
| T21 | 2 | Per-page Open Graph + Twitter cards | P0 | H | L | Completed | `lib/seo.ts` `pageMetadata()` | Previously subpages inherited home OG copy |
| T22 | 2 | Image alt text | P1 | H | L | Completed | existing components | Descriptive alts already present |
| T23 | 2 | Internal linking | P1 | H | L | Completed | navbar, footer, CTA bands | No new orphan pages |
| T24 | 2 | Breadcrumb structured data | P1 | M | L | Completed | `lib/seo.ts` `breadcrumb()` | 6 breadcrumb nodes |
| T25 | 2 | Explicit image dimensions | P2 | M | M | Completed | `SmartImage` | `width`/`height` or `fill` on every image |
| T26 | 2 | Modern image formats (WebP/AVIF) | P2 | M | L | Completed | `next.config.ts` | `formats: ["image/avif","image/webp"]` |

## Structured data

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T30 | 2 | Organization + WebSite (global) | P0 | H | L | Completed | `lib/seo.ts` `siteGraph()` | |
| T31 | 2 | Person (director) | P1 | M | L | Completed | `lib/seo.ts` | Real LinkedIn profile only |
| T32 | 2 | Place (India HQ and Canada office) | P1 | M | L | Completed | `lib/seo.ts` | Real addresses from `lib/data.ts` |
| T33 | 2 | ItemList per catalog page | P1 | M | L | Completed | `lib/seo.ts` `itemBuilder()` | 4 catalogs |
| T34 | 2 | CollectionPage per catalog page | P1 | M | L | Completed | `lib/seo.ts` `collectionPage()` | |
| T35 | 2 | ContactPage | P1 | M | L | Completed | `app/contact/page.tsx` | Existing schema retained and corrected |
| T36 | 2 | BreadcrumbList | P1 | M | L | Completed | `lib/seo.ts` `breadcrumb()` | |
| T37 | 2 | FAQPage | P2 | M | M | Not applicable | — | No genuine FAQ content on site; inventing it is not allowed |
| T38 | 2 | Product / Offer with real prices | P2 | M | H | Requires human approval | — | No public prices in content; cannot fabricate |
| T39 | 2 | JSON-LD validation | P0 | H | L | Completed | build output | 27 indexable-page blocks, 0 parse errors |

## GEO / AEO

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T40 | 2 | Entity clarity (name, NAP, sameAs, founder) | P1 | H | L | Completed | `lib/seo.ts`, `lib/data.ts` | |
| T41 | 2 | AI crawler policy | P1 | M | L | Completed | `app/robots.ts` | GPTBot blocked; other training agents use public policies |
| T42 | 2 | Server-rendered content | P0 | H | L | Completed | SSG | Verified in raw HTML |
| T43 | 2 | Question-style headings / direct answers | P2 | M | M | Completed | `/buyer-guide`, `/soapnuts` | Buyer sourcing and specification prompts |
| T44 | 2 | llms.txt | P2 | L | L | Completed | `app/llms.txt/route.ts` | States facts already visible on site |

## E-E-A-T / trust

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T50 | 2 | Company story + founding year | P1 | H | L | Completed | home page, `siteGraph()` | On-site claim, not independently verified |
| T51 | 2 | Contact details + two offices | P1 | M | L | Completed | `/contact`, footer, schema | |
| T52 | 2 | Privacy policy | P1 | M | M | Requires human approval | — | Legal text; owner must approve |
| T53 | 2 | Terms page | P2 | M | M | Completed | `/terms-conditions` | Existing; marked `noindex` |
| T54 | 2 | Certifications / lab credentials | P1 | H | M | Requires human approval | — | Site mentions certifications; documents not shown. Do not invent certificate numbers |
| T55 | 2 | Real case studies / testimonials | P2 | M | H | Requires human approval | — | None exist in content; cannot fabricate |

## Local SEO

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T60 | 2 | Consistent NAP | P1 | M | L | Completed | `lib/data.ts`, schema | |
| T61 | 2 | Google Business Profile (Faridabad) | P1 | M | M | Requires external access | — | See OWNER-ACTIONS |
| T62 | 2 | Map link on contact | P3 | L | L | Completed | `app/contact/page.tsx` | Google Maps link present |
| T63 | 2 | Real location pages | P3 | L | H | Not applicable | — | Only two real offices; doorway pages would be spam |

## Analytics / integrations

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T70 | 2 | GA4 loader (env-gated) | P1 | H | L | Completed | `components/Analytics.tsx` | Loads only if `NEXT_PUBLIC_GA_ID` is set |
| T71 | 2 | Conversion / event tracking | P1 | H | L | Completed | `lib/analytics.ts`, `components/AnalyticsEvents.tsx`, `ContactForm` | `enquiry_email_draft`, `whatsapp_click`, `email_click`, `phone_click`, `outbound_click`, `download` |
| T72 | 2 | Search Console verification support | P0 | H | L | Completed | layout `verification` | Needs token from owner |
| T73 | 2 | Bing verification support | P1 | M | L | Completed | layout `verification` | `BING_SITE_VERIFICATION` |
| T74 | 2 | Connect GA4 property | P1 | H | L | Requires external access | — | Owner provides `G-XXXX` |
| T75 | 2 | Consent handling | P2 | M | M | Recommended | — | Depends on jurisdiction (DPDP/GDPR) |

## Validation

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T80 | 2 | Production build | P0 | H | L | Completed | `npm run build` | Exit 0 |
| T81 | 2 | Type-check | P0 | H | L | Completed | `next build` | TS project; build type-checks |
| T82 | 2 | Lint | P1 | M | L | Not applicable | — | No lint script in `package.json` |
| T83 | 2 | JSON-LD parse validation | P0 | H | L | Completed | build output | 25 blocks, 0 errors |
| T84 | 2 | Sitemap / robots validation | P0 | H | L | Completed | local `next start` | Both 200; 7 sitemap URLs |
| T85 | 2 | Broken-link / status check | P1 | H | M | Partially completed | local crawl | All local routes 200; external links not crawled |
| T86 | 2 | Redirect-chain check | P1 | M | L | Requires external access | — | Needs final domain + hosting |
| T87 | 2 | Metadata uniqueness + length | P1 | M | L | Completed | build output | 9 unique titles/descriptions, ≤160 |
| T88 | 2 | Lighthouse / CWV | P2 | M | M | Requires external access | — | Needs deployed URL |

## Stage 3 growth

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| T90 | 3 | Backlink opportunities | P2 | M | M | Completed | `seo/BACKLINK-OPPORTUNITIES.md` | Research only, no outreach |
| T91 | 3 | Content calendar | P1 | H | M | Completed | `seo/CONTENT-CALENDAR.md` | |
| T92 | 3 | Monthly report template | P2 | M | L | Completed | `seo/MONTHLY-SEO-REPORT-TEMPLATE.md` | |
| T93 | 3 | Competitor monitoring | P2 | M | L | Completed | `seo/COMPETITOR-MONITORING.md` | |
| T94 | 3 | Conversion optimization plan | P2 | M | L | Completed | `seo/CONVERSION-OPTIMIZATION-PLAN.md` | |
| T95 | 3 | Growth strategy (final) | P1 | H | M | Completed | `seo/SEO-GROWTH-STRATEGY.md` | |
| T96 | 3 | Backlink outreach execution | P3 | M | H | Requires human approval | — | No outreach sent |

## Release and measurement status

| ID | Stage | Task | Priority | Impact | Effort | Status | Evidence / files | Notes |
|---|---|---|---|---|---|---|---|---|
| R01 | 2 | New deploy and live SEO regression check | P0 | H | L | Requires human approval | OWNER-ACTIONS | Changes are local |
| R02 | 3 | Search Console indexing and visibility baseline | P0 | H | L | Requires external access | OWNER-ACTIONS | Actual ranks and index coverage unavailable |
| R03 | 2 | Optional legacy consolidation | P1 | H | M | Requires human approval | OWNER-ACTIONS | Scope focused on the new website |
| R04 | 2 | No-JavaScript headings and responsive render | P1 | H | M | Completed | IMPLEMENTATION-REPORT | Local Chrome |
| R05 | 3 | Competitor, buyer content and ethical outreach planning | P1 | H | M | Completed | Research and growth documents | Outreach requires approval |
| R06 | 2 | Field Core Web Vitals | P2 | M | M | Requires external access | CWV and CrUX | Lab LCP and CLS measured locally |
