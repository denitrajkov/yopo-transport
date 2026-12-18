import { NextResponse, type NextRequest } from "next/server";
import { isGone, legacyDestination } from "@/lib/legacyUrls";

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
  const destination = legacyDestination(path) ?? (path !== pathname || redirectHost ? path : null);
  if (destination) {
    // Plain URL, not nextUrl.clone(): NextURL re-adds the original trailing
    // slash when formatting, which would redirect /contact/ to itself.
    const url = redirectHost ? new URL("https://www.yopoexpedite.com") : new URL(request.url);
    url.search = request.nextUrl.search;
    url.pathname = destination;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|_vercel/|api/).*)"],
};
