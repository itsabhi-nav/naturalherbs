# Decisions Log — NaturalHerbs India

**Started:** 2026-12-01

Every assumption, default and judgment call made during the SEO work is recorded here.

## Research tier

- **Tier B** was used. Live web access was available (public SERPs and competitor sites were fetched), but no Search Console, GA4, Bing, or keyword-tool credentials exist. Search volume, difficulty, CPC, traffic and backlink counts are therefore `UNAVAILABLE`. No estimate is presented as verified.

## Defaults applied (owner did not need to answer)

| # | Decision | Default chosen | Reason |
|---|---|---|---|
| D1 | Site URL source | `NEXT_PUBLIC_SITE_URL` env, fallback `https://mynaturalherbs.com` | Avoid hardcoded domains; one change updates canonical, sitemap, OG |
| D2 | Production domain | `https://mynaturalherbs.com` | Confirmed by owner; live canonical, sitemap and robots verified 2026-12-01 |
| D3 | Languages | English only | Site content is single-language; no hreflang added |
| D4 | Default `x-default` | Not applicable | Single-language site |
| D5 | AI crawler policy | Allow search + retrieval agents; training crawlers follow wildcard default | No owner preference given; documented as reversible |
| D6 | llms.txt | Added, marked optional | No ranking/indexing claim made |
| D7 | FAQ content | Not added | No genuine FAQ content exists; inventing it violates the no-fabrication rule |
| D8 | Product schema | ItemList of `Product` nodes per catalog | Matches visible catalog lists; no prices/ratings invented |
| D9 | Privacy policy | Not created | Legal text needs owner/legal approval; outlined in OWNER-ACTIONS |
| D10 | Terms page | Kept, `noindex` | Existing page; noindex avoids thin legal page in index |
| D11 | URL structure | Unchanged | Live site; changing slugs risks ranking loss without approval |
| D12 | Sitemap `lastmod` | Omitted | No reliable per-page dates in content; fabricated dates avoided |
| D13 | Sitemap images | Not added | Product imagery is external Unsplash stock, not owned product photos |
| D14 | Analytics | GA4 only, env-gated; no GTM | Keep it light; loads nothing without an ID |
| D15 | Consent handling | Not implemented | Requires legal review per jurisdiction (DPDP/GDPR) |
| D16 | Staging protection | Documented, not automated | Vercel preview config needs account access |
| D17 | Branching | Work committed directly to `main` at owner's request | Owner explicitly asked for no branches |
| D18 | LocalBusiness duplication | Kept India + Canada offices as separate nodes | Both are real, distinct addresses |

## Open items needing owner input

- Confirm the real production domain (`NEXT_PUBLIC_SITE_URL`).
- Real GA4 measurement ID.
- Google/Bing verification tokens.
- Privacy policy approval.
- Which certifications/credentials may be publicly claimed (and proof).
- Whether model-training crawlers should stay allowed.
- Approval for any backlink outreach.
- Real product photography to replace stock imagery.

## 2026-12-17 follow-up decisions

| Decision | Reason |
|---|---|
| Brand plus Indian B2B exporter on home, focused intents on each catalog | Reduce overlap between homepage and extracts, keep copy relevant to wholesale buyers |
| Use the new Netlify domain as the canonical production target | Observed in the public deployment; old domain reviewed only as possible duplication |
| Publish the sourcing guide in the local change set | A single page answers recurring buyer questions and connects the five catalogs |
| Keep Indexable production and add preview/branch noindex headers | Keep public previews out of search while allowing them to render for review |
| Keep GPTBot disallowed and OAI-SearchBot eligible on public URLs | Matches the explicit prompt and [OpenAI crawler controls](https://developers.openai.com/api/docs/bots) |
| Use organization and office place entities | Public addresses support contact. Eligibility for customer-facing premises still requires confirmation |
| Record email draft intent | A mailto handoff provides no evidence of successful delivery |
