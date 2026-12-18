import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [65, 75],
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
};

export default nextConfig;
