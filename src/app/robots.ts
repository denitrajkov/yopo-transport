import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Old WordPress paths (/wp-*, /feed…) are deliberately NOT blocked here:
      // Google must be able to crawl them to see the 410 Gone from src/proxy.ts.
      disallow: ["/api/"],
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
