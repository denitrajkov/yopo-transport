import type { NextConfig } from "next";
import { LEGACY_REDIRECTS, NUMBERED_SLUG_PAGES } from "./src/lib/legacyUrls";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  // Trailing slashes are handled in src/proxy.ts, so /about-us/ goes straight
  // to /about with a single 301 instead of 308 → 301.
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Old WordPress URLs → closest page on the new site (see src/lib/legacyUrls.ts).
    // WordPress junk and spam URLs are NOT redirected; src/proxy.ts returns 410.
    return [
      ...Object.entries(LEGACY_REDIRECTS).map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301 as const,
      })),
      ...NUMBERED_SLUG_PAGES.map((page) => ({
        source: `/${page}-:num(\\d+)`,
        destination: `/${page}`,
        statusCode: 301 as const,
      })),
    ];
  },
};

export default nextConfig;
