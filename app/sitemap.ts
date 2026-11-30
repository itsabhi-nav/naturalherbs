import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * Only canonical, indexable, 200-status URLs.
 * `lastModified` is omitted because no reliable per-page date exists in the
 * content layer; fabricated dates are worse than none.
 * `/terms-conditions` is intentionally excluded: it is `noindex`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/herbal-extracts`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/raw-herbs`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/oils`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/soapnuts`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/henna`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
