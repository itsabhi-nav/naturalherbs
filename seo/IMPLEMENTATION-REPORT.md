# NaturalHerbs India SEO audit and implementation

Updated 2026-12-17. Scope is `mynaturalherbs.com`. Compared the three supplied workflows with the previous implementation in the repository and verified the public live baseline. Findings in this report distinguish live baseline from the local change set.

## Baseline and changes

| Area | Live baseline | Verified local change |
|---|---|---|
| Crawl and HTML | Seven indexable pages, HTTP 404 and valid crawl files. Hero H1s hidden at opacity 0 before JS. | Eight sitemap URLs. Home and product headings visible without JS. Missing URL has no inherited home canonical. |
| Snippets and intent | Unique tags existed. Home title was primarily a slogan. | Descriptive titles and metadata for home and all product pages, with wholesale India intent and consistent social titles. |
| Structured data | Site-level array lacked context, contact marked up a store and category pages assigned all products the same URL. | Schema.org graph with Organization, WebSite, Person and office Places. Collection pages use visible item lists. Breadcrumbs and a ContactPage use matching page content. |
| Crawler policy | GPTBot used the allow-all wildcard. | GPTBot disallowed. OAI-SearchBot has explicit public access and admin/API exclusions. Production and branch preview index directives tested locally. |
| Buyer content | Some category introductions focused on broad benefits and stock imagery. | Product groups and order details are clearer. Soapnut format guidance and the buyer guide explain specifications, samples, COA and SDS. |
| Mobile and speed | Homepage hero fetched the current forest image from a third party; interior headings relied on framer-motion. | Same image served locally through Next Image, no random-photo fallback, and interior hero uses static HTML. Static build first-load JS for extracts fell from 154 kB to 108 kB. |
| Enquiry measurement | Form event implied a sent submission. | `enquiry_email_draft` reflects opening an email draft. Email and phone click events omit link contents. |
| Hosting and measurement | Production response identifies Netlify. Search Console visibility unavailable. | Netlify owner instructions, public baseline, mapping, review plan and test command ready. |

## Verification

- `npm run build` passed before and after. `npx --no-install tsc --noEmit` and `git diff --check` passed. Build performed Next lint/type checks. No standalone lint script is configured.
- `python3 scripts/seo-smoke.py http://localhost:3100` passed across eight indexable pages, terms and a genuine 404. Checked canonical targets, title/description uniqueness, OG and Twitter title/image delivery, sitemap, robots groups, JSON-LD parse and graph context, index directives, internal links, fragments and slash redirect.
- Isolated branch-preview build with `NEXT_PUBLIC_SITE_URL=https://seo-test.example` passed the same crawl. Canonicals, sitemap, robots and social assets used the configured origin, and preview pages returned the noindex header.
- Existing Chrome mobile E2E, fast-scroll and slow-phone scripts confirmed visible page content and navigation. The E2E test now reads the menu button's ARIA state and includes the buyer guide. Desktop/mobile browser checks confirmed homepage and soapnut heading opacity 1 with JavaScript disabled.
- The final browser check passed for searching Ashwagandha in the extract catalog and opening the enquiry draft with WhatsApp fallback. The test verified that the analytics event recorded product interest without form values.
- Illustrative single local Chrome runs reported homepage LCP from 4.39 s to 0.70 s on a 390px viewport and from 1.85 s to 0.32 s on a 1440px viewport. CLS was 0 in these runs. These are unthrottled lab observations, with image cache and network state uncontrolled. Field CWV, INP and deployed-page speed remain unverified.
- The public samples establish successful HTTP responses and one-hop production redirects. Search Console indexing, keyword positions, traffic, backlink counts and GA4 connectivity remain unverified. No separate rich-result conformance claim is made.

## Files

- Technical and editorial pages: `app/page.tsx`, `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`, `app/llms.txt/route.ts`, `app/{buyer-guide,contact,henna,herbal-extracts,oils,raw-herbs,soapnuts}/page.tsx`.
- Components: `components/{AnalyticsEvents,ContactForm,Footer,Hero,JsonLd,PageHero,SmartImage}.tsx`.
- Core, assets and hosting: `lib/seo.ts`, `lib/data.ts`, `public/forest-hero.webp`, `next.config.ts`, `.env.example`.
- Verification: `scripts/seo-smoke.py`, `scripts/e2e-test.mjs`.
- Research and execution: the SEO workspace contains the baseline, task tracker, decision log, page-to-query map, competitor and content plans, monitoring and conversion templates, owner actions and this report.

## Release status

Code and documentation are local. An approved production release and Search Console verification are the immediate pending tasks. Refer to [owner actions](OWNER-ACTIONS.md) for Netlify and indexing steps. Changes to old hosting are outside this release. Renewed public search checks cover actual status only after release and recrawl.
