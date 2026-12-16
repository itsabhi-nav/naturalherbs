import { SITE_URL, SITE_NAME, SEO_SUMMARY } from "@/lib/seo";
import { BRAND, EXTRACTS, RAW_HERBS, OILS } from "@/lib/data";

export const dynamic = "force-static";

/**
 * llms.txt: an optional, human-readable summary for AI tools.
 * It is NOT a ranking or indexing mechanism; it only states facts that are
 * already visible on the site.
 */
export function GET() {
  const body = `# ${SITE_NAME}

> ${SEO_SUMMARY}

## About
- Established: ${BRAND.estd}
- India HQ: ${BRAND.addressIndia}
- Canada office: ${BRAND.addressCanada}
- Email: ${BRAND.email}
- WhatsApp / India phone: ${BRAND.phoneIndia}
- Canada phone: ${BRAND.phoneCanada}

## Product pages
- [Herbal extracts](${SITE_URL}/herbal-extracts): ${EXTRACTS.length} standardized botanical extracts.
- [Raw herbs](${SITE_URL}/raw-herbs): ${RAW_HERBS.length} raw medicinal herbs and powders.
- [Essential oils](${SITE_URL}/oils): ${OILS.length} essential and aromatic oils.
- [Soapnuts](${SITE_URL}/soapnuts): bulk shells, liquid extract and custom packing.
- [Henna & indigo](${SITE_URL}/henna): natural hair colour and indigo powder.
- [Contact](${SITE_URL}/contact): quotes, samples, COA and MSDS.

- [Wholesale buyer guide](${SITE_URL}/buyer-guide): sourcing checklist, samples, COA and SDS.

## Notes
- Single language: English (en).
- Canonical domain: ${SITE_URL}
- This file lists real, visible content only. No rankings, ratings or certifications are claimed beyond what the pages state.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
