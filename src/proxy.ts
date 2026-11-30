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

  const destination = legacyDestination(path) ?? (path !== pathname ? path : null);
  if (destination) {
    // Plain URL, not nextUrl.clone(): NextURL re-adds the original trailing
    // slash when formatting, which would redirect /contact/ to itself.
    const url = new URL(request.url);
    url.pathname = destination;
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Every page path, except: Next internals, Vercel analytics, API routes,
    // sitemap/robots, the thank-you pages, and any file with an extension
    // (images, video, icons, JS, CSS…).
    "/((?!_next/|_vercel/|api/|sitemap\\.xml|robots\\.txt|contact/thank-you|become-a-driver/thank-you|.*\\.[a-zA-Z0-9]+$).*)",
    // WordPress files do have extensions, so match them explicitly to send 410.
    "/wp-admin/:path*",
    "/wp-includes/:path*",
    "/wp-content/:path*",
    "/:file(wp-.*\\.php)",
    "/xmlrpc.php",
  ],
};
