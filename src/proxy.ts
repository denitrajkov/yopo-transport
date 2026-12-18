import { NextResponse, type NextRequest } from "next/server";
import { isGone, legacyDestination } from "@/lib/legacyUrls";

// Page-view tags can read the full browser URL. Application data belongs
// only in the POST body. Keep public campaign labels and attribution IDs.
function driverQuery(params: URLSearchParams) {
  const clean = new URLSearchParams();
  for (const [key, value] of params) {
    if (key === "_rsc" || /^(gclid|gbraid|wbraid|fbclid|ttclid|msclkid|li_fat_id)$/.test(key)) {
      if (/^[\w.~-]+$/.test(value)) clean.set(key, value);
    } else if (/^utm_(source|medium|campaign|content|term|id|source_platform|creative_format|marketing_tactic)$/.test(key)) {
      if (/^[\w. -]{1,100}$/.test(value) && !/\d{7}/.test(value.replace(/[. -]/g, ""))) {
        clean.set(key, value);
      }
    }
  }
  return clean;
}

/**
 * SEO clean-up for URLs left over from the old WordPress site:
 *   1. WordPress junk / hacked spam pages → 410 Gone
 *   2. Old WordPress pages with a trailing slash → one 301 to the new page
 *   3. Any other trailing slash → one 301 to the same path without it
 *
 * next.config.ts sets `skipTrailingSlashRedirect`, so #3 replaces Next's own
 * 308 trailing-slash redirect. Query strings (UTM etc.) are kept.
 */
export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") || "/" : pathname;

  if (isGone(path, searchParams)) {
    return new NextResponse("410 Gone", {
      status: 410,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  const host = request.headers.get("host")?.split(":")[0].toLowerCase();
  const scheme = request.headers.get("x-forwarded-proto")?.split(",")[0].trim() ?? request.nextUrl.protocol.slice(0, -1);
  const redirectHost = host === "yopoexpedite.com" ||
    (host === "www.yopoexpedite.com" && scheme === "http");
  const destination = legacyDestination(path) ?? path;
  const permanent = destination !== pathname || redirectHost;
  const driverPage = destination === "/become-a-driver" || destination === "/become-a-driver/thank-you";
  const clean = driverPage && searchParams.size ? driverQuery(searchParams) : null;
  const stripQuery = clean && clean.size !== searchParams.size;
  if (permanent || stripQuery) {
    // Plain URL, not nextUrl.clone(): NextURL re-adds the original trailing
    // slash when formatting, which would redirect /contact/ to itself.
    const url = redirectHost ? new URL("https://www.yopoexpedite.com") : new URL(request.url);
    url.search = stripQuery ? clean.toString() : request.nextUrl.search;
    url.pathname = destination;
    return NextResponse.redirect(url, permanent ? 301 : 307);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|_vercel/|api/).*)"],
};
