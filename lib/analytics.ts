/**
 * Tiny analytics helper. No-ops unless GA4 (gtag) is present, so it is safe to
 * call from anywhere. Events only fire when NEXT_PUBLIC_GA_ID is configured.
 */
type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as GtagWindow;
  if (typeof w.gtag === "function") w.gtag("event", event, params);
}
