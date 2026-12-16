# Owner actions for NaturalHerbs India

Updated 2026-12-17. The public production response identifies Netlify. The legacy domain serves a GoDaddy Website Builder site. The code and copy changes in this audit are local.

## 1. Approve the Netlify release and verify both environments

1. Review the changes in a Netlify Deploy Preview. Verify the preview homepage has an `X-Robots-Tag: noindex` header and the title and navigation look right on a phone.
2. In Netlify → Project configuration → Environment variables, set or confirm `NEXT_PUBLIC_SITE_URL=https://mynaturalherbs.com` for production builds. Keep the canonical production origin for preview builds.
3. After an approved release, run `python3 scripts/seo-smoke.py https://mynaturalherbs.com`. Check the live homepage returns HTTP 200 without a noindex header and the new sitemap includes the buyer guide. Confirm the public robots response blocks GPTBot and permits OAI-SearchBot on public pages.

[Netlify deploy contexts](https://docs.netlify.com/deploy/deploy-overview/)

## 2. Verify Google Search Console and capture a baseline

1. Add the Domain properties `mynaturalherbs.com` and, if you control it, `natural-herbs.in`. Verify each with the TXT record at its DNS provider.
2. If using HTML metadata for the new site, pick the **URL prefix** property `https://mynaturalherbs.com/` and put the tag's content value in Netlify's build variable `GOOGLE_SITE_VERIFICATION`. Deploy and verify.
3. In the new property, submit `https://mynaturalherbs.com/sitemap.xml` under **Sitemaps**.
4. Inspect home, soapnuts, extracts and the buyer guide first. Record Google-selected canonical, indexed status and any reported exclusion. Use the live test before requesting indexing for priority pages.
5. Export the last 28 days of queries and pages, split by India and export markets where the sample supports it. Keep that export as the baseline for the monthly report.

[Search Console property types](https://support.google.com/webmasters/answer/34592) · [URL Inspection](https://support.google.com/webmasters/answer/12482179)

### Search Console findings from 2026-12-17

- The live deployment emitted 110 invalid `Product` items: 60 herbal extracts, 24 raw herbs, 19 oils, 2 soapnut concentrates and 5 items on contact. The SEO branch uses `ItemList` for the catalogs and an enquiry page entity for contact. After the release, run the smoke test and use Rich Results Test or URL Inspection on `/oils`, `/herbal-extracts`, `/raw-herbs`, `/soapnuts` and `/contact`. Once each live URL serves the corrected markup, select **Validate fix** for the Product snippets issue and let Google finish the cycle. Dedicated product rich results require a specific product page with eligible, accurate product data.
- All three HTTP or www homepage variants permanently redirect to `https://mynaturalherbs.com/`. The combined HTTP+www variant takes two hops. Their redirect exclusion is expected. Use URL Inspection on the HTTPS apex homepage to see Google's selected canonical and indexing status.
- Both www `/lander` variants now lead to the HTTPS apex `/lander` response, which already returns 404 and is outside the sitemap. The old duplicate observations can clear as Google revisits them. Leave the 404 in place for this path, which has no equivalent page in the site.
- `/terms-conditions` intentionally returns 200 with `noindex`. `/manifest.webmanifest` is a 200 JSON app manifest and stays outside the sitemap. Neither is a target for organic search indexing.

[Product snippet requirements](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) · [Page indexing report](https://support.google.com/webmasters/answer/7440203)

## 3. Consolidate the legacy domain if it has been retired

The GoDaddy site at `natural-herbs.in` returns 200 and its homepage declares itself canonical. A public result also surfaced its soapnut page. The original site may have shoppers using its store or booking flow, so review store, booking, email and DNS dependencies before retiring it. Preserve any active flows and export the Search Console and backlink landing-page inventory.

If you own both domains and want all matching supplier pages moved, serve a direct 301 or 308 on the **old host** for each mapping below. Test both old host aliases and HTTPS, and preserve query parameters where appropriate. Configure path rules in the old hosting layer or an explicitly approved replacement redirect host. Keep existing mail DNS records.

| Old path on natural-herbs.in | Destination on mynaturalherbs.com |
|---|---|
| `/`, `/home` | `/` |
| `/herbal-extracts` | `/herbal-extracts` |
| `/raw-herbs` | `/raw-herbs` |
| `/oils` | `/oils` |
| `/soapnuts` | `/soapnuts` |
| `/henna` | `/henna` |
| `/terms-%26-conditions` | `/terms-conditions` |

The old sitemap lists a homepage contact fragment. Browsers omit the fragment from HTTP requests, so a host-level redirect cannot match it by itself. Keep the contact link visible on the destination homepage. Confirm destinations for any store or booking URLs before applying broad rules. If the whole eligible site moves, use Search Console Change of Address after successful redirect checks and keep redirects active for at least a year. Update the website link on real profiles and partner pages.

[Legacy sitemap](https://natural-herbs.in/sitemap.website.xml) · [Google site move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

## 4. Verify measurement and business evidence

- **Bing Webmaster Tools** — Import the verified Search Console property or use the optional build variable `BING_SITE_VERIFICATION`. Check the sitemap status.
- **GA4** — Confirm the applicable privacy and consent setup, then set the production build variable `NEXT_PUBLIC_GA_ID` and verify events in DebugView after deployment. `enquiry_email_draft`, `phone_click`, `email_click` and `whatsapp_click` measure actions that may lead to an enquiry. Reconcile these with actual inbox, WhatsApp and sales records.
- **Listings** — Confirm whether customers can visit a staffed Faridabad location or the business provides eligible in-person service before creating a Google Business Profile. Apply the same eligibility check separately to Cambridge.
- **Product evidence** — Supply redacted batch COA/SDS, accurate extract specifications, certificate scope and expiry, lead-time and MOQ ranges and product/facility photographs. Start with soapnut grades, assay meaning and packing options. Review inherited claims about certifications, export volumes and customer retention before promoting them.
- **Editorial and outreach approvals** — Approve privacy copy, customer stories and permission to contact approved trade or partner prospects before publication or outreach.

[Google Business Profile eligibility](https://support.google.com/business/answer/13763036)
