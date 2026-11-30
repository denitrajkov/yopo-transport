/**
 * Old WordPress URLs that Google still crawls.
 *
 * Shared by next.config.ts (301 redirects) and src/proxy.ts (410 Gone and
 * trailing-slash handling). Paths are written without a trailing slash.
 */

/** Old WordPress pages → closest page on the new site (301). */
export const LEGACY_REDIRECTS: Record<string, string> = {
  "/about-us": "/about",
  "/about-redesign": "/about",
  "/our-services": "/services",
  "/drive-with-us": "/become-a-driver",
  "/drive-with-us-redisgn": "/become-a-driver",
};

/**
 * WordPress appended numbers to duplicate page slugs (/services-85,
 * /for-shippers-208, /become-a-driver-152…). Any number → the real page (301).
 */
export const NUMBERED_SLUG_PAGES = ["services", "for-shippers", "become-a-driver"];

const NUMBERED_SLUG = new RegExp(`^/(${NUMBERED_SLUG_PAGES.join("|")})-\\d+$`);

/**
 * Old WordPress default post and spam pages injected when the old site was
 * hacked. Never redirect these — answer 410 Gone so Google drops them.
 */
const GONE_EXACT = new Set([
  "/hello-world",
  "/hello-world/feed",
  "/9-better-casinos-on-the-internet-for-real-currency",
  "/9-better-casinos-on-the-internet-for-real-currency/feed",
  "/you-can-find-escorts-off-bridgetown-hookers-away-2",
  "/you-can-find-escorts-off-bridgetown-hookers-away-2/feed",
  "/pay-by-mobile-slots",
  "/pay-by-mobile-slots/feed",
  "/xmlrpc.php",
]);

/** WordPress-only sections; everything under them is gone. */
const GONE_PREFIXES = ["/author", "/search", "/wp-admin", "/wp-includes", "/wp-content"];

/** Where a legacy path should 301 to, or null. `path` has no trailing slash. */
export function legacyDestination(path: string): string | null {
  if (path in LEGACY_REDIRECTS) return LEGACY_REDIRECTS[path];
  const numbered = path.match(NUMBERED_SLUG);
  return numbered ? `/${numbered[1]}` : null;
}

/** True if the request is old WordPress junk/spam that should get 410. */
export function isGone(path: string, searchParams: URLSearchParams): boolean {
  // WordPress search (?s=…). Nothing on this site uses a query param named "s".
  if (searchParams.has("s")) return true;
  if (GONE_EXACT.has(path)) return true;
  if (GONE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) return true;
  if (/^\/wp-[^/]*\.php$/.test(path)) return true;
  // WordPress RSS feeds: /feed, /<anything>/feed, /<anything>/feed/rss2.
  // No real route on this site ends in /feed.
  return /(^|\/)feed(\/rss2)?$/.test(path);
}
