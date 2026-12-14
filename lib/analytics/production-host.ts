/** Public hostnames where GA4 and Hotjar are allowed to load. */
export const PRODUCTION_ANALYTICS_HOSTS = ["aurove.xyz", "www.aurove.xyz"] as const;

const ALLOWED_HOSTS = new Set<string>(PRODUCTION_ANALYTICS_HOSTS);

function normalizeHostname(hostname: string): string {
  return hostname.trim().toLowerCase().replace(/\.$/, "");
}

/**
 * True only for the public production site.
 * `location.hostname` has no port; comparison is case-insensitive.
 */
export function isProductionAnalyticsHost(hostname: string): boolean {
  return ALLOWED_HOSTS.has(normalizeHostname(hostname));
}
