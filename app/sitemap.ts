import type { MetadataRoute } from "next";
import { HOME_URL, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: HOME_URL },
    { url: `${SITE_URL}/herbal-extracts` },
    { url: `${SITE_URL}/raw-herbs` },
    { url: `${SITE_URL}/oils` },
    { url: `${SITE_URL}/soapnuts` },
    { url: `${SITE_URL}/henna` },
    { url: `${SITE_URL}/contact` },
    { url: `${SITE_URL}/buyer-guide` },
  ];
}
