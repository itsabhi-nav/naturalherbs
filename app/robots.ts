import type { MetadataRoute } from "next";
import { SITE_URL, SITE_HOST } from "@/lib/seo";

/**
 * Search crawlers and AI search/retrieval agents are allowed.
 * Model-training crawlers (GPTBot, CCBot, etc.) are intentionally not given
 * explicit rules; they follow the wildcard default. Flipping that is an
 * owner decision, documented in seo/DECISIONS-LOG.md.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: ["Googlebot", "Bingbot", "DuckDuckBot", "Applebot"],
        allow: "/",
      },
      {
        // AI answer engines + user-triggered retrieval
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Claude-SearchBot",
          "Claude-User",
          "BingPreview",
        ],
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_HOST,
  };
}
