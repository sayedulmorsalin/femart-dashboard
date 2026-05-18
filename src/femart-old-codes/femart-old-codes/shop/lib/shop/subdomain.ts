/**
 * Extracts the tenant slug from the current hostname.
 * Follows normalization rules: lowercase, remove port, remove www.
 */
export function extractTenantSlug(hostname: string): string | null {
  if (!hostname) return null;

  hostname = hostname.toLowerCase().trim();

  // 1. Remove port
  hostname = hostname.split(":")[0];

  // 2. Explicitly ignore apex domain
  if (hostname === "femart.shop" || hostname === "www.femart.shop") {
    return null;
  }

  // 3. Remove leading www.
  hostname = hostname.replace(/^www\./, "");

  const parts = hostname.split(".");

  // 4. Reserved Subdomains
  const reserved = ["www", "admin", "api", "dashboard", "cdn", "assets", "mail", "ftp", "root"];

  let slug: string | null = null;

  // 5. Localhost development (e.g., gazellefashion.localhost)
  if (hostname.includes("localhost")) {
    slug = parts.length >= 2 ? parts[0] : null;
  }
  // 6. Production (e.g., gazellefashion.femart.shop — exactly 3 parts)
  else if (parts.length === 3) {
    slug = parts[0];
  }

  if (slug && reserved.includes(slug)) {
    return null;
  }

  return slug;
}

/**
 * Resolves the active shopId for the UI.
 * Derives it from the hostname or falls back to a query param for testing.
 */
export function resolveShopId(): string | null {
  if (typeof window === "undefined") return null;

  const fromHostname = extractTenantSlug(window.location.hostname);
  if (fromHostname) return fromHostname;

  // [DEVELOPMENT ONLY] Fallback for direct localhost:3000 access
  /*
  const params = new URLSearchParams(window.location.search);
  return params.get("shopId");
  */
  return null;
}
