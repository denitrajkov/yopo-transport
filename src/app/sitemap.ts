import type { MetadataRoute } from "next";
import { siteConfig, services } from "@/lib/data";
import { blogPosts } from "@/lib/blog";
import { jobOpenings } from "@/lib/careers";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const paths = [
    "/", "/about", "/services", "/for-shippers", "/for-brokers", "/team", "/blog", "/careers", "/become-a-driver", "/apply-for-dispatch", "/contact", "/privacy-policy", "/fleet",
    ...services.map(({ slug }) => "/services/" + slug),
    ...blogPosts.map(({ slug }) => "/blog/" + slug),
    ...jobOpenings.map(({ slug }) => "/careers/" + slug),
  ];
  return paths.map(path => ({ url: baseUrl + path }));
}
