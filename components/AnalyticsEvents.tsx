"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/**
 * Global click tracking for outbound actions. No-ops unless GA4 is loaded
 * (NEXT_PUBLIC_GA_ID set). Attached once per page load.
 */
export default function AnalyticsEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (href.includes("wa.me")) {
        track("whatsapp_click", { link_url: href });
      } else if (anchor.hasAttribute("download") || /\.pdf($|\?)/i.test(href)) {
        track("download", { file: href });
      } else if (href.startsWith("mailto:")) {
        track("email_click", { link_url: href });
      } else if (href.startsWith("tel:")) {
        track("phone_click", { link_url: href });
      } else if (/^https?:\/\//.test(href) && !href.includes(window.location.host)) {
        track("outbound_click", { link_url: href });
      }
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
