import type { Metadata } from "next";
import { siteConfig } from "./data";

const base = siteConfig.siteUrl;
export const organization = base + "/#organization";
export const website = base + "/#website";
export const preview = process.env.SEO_NOINDEX === "1" ||
  (!!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production");
export const absolute = (path: string) => new URL(path, base).href;

export function pageMetadata(path: string, title: string, description: string,
  image = "/images/for-brokers.png", alt = "Yopo Expedite trucking", publishedTime?: string): Metadata {
  const url = absolute(path);
  const images = [{ url: absolute(image), alt }];
  return {
    title: { absolute: title }, description, alternates: { canonical: url },
    robots: { index: !preview, follow: true },
    openGraph: {
      title, description, url, images, siteName: siteConfig.name, locale: "en_US",
      ...(publishedTime ? { type: "article", publishedTime } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function PageSchema({ path, name, service }: {
  path: string; name: string; service?: string;
}) {
  const url = absolute(path);
  const parent = path.startsWith("/services/") ? "/services" :
    path.startsWith("/blog/") ? "/blog" : path.startsWith("/careers/") ? "/careers" : "";
  const crumbs = [["Home", "/"]];
  if (parent) crumbs.push([parent[1].toUpperCase() + parent.slice(2), parent]);
  if (path !== "/") crumbs.push([name, path]);
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : "WebPage",
        "@id": url, url, name, inLanguage: "en-US",
        isPartOf: { "@id": website }, about: { "@id": organization },
        ...(service && { mainEntity: { "@id": url + "#service" } }),
        ...(crumbs.length > 1 && { breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([label, href], i) => ({
            "@type": "ListItem", position: i + 1, name: label, item: absolute(href),
          })),
        }}),
      },
      ...(service ? [{
        "@type": "Service", "@id": url + "#service", name, url,
        description: service, areaServed: "United States", provider: { "@id": organization },
      }] : []),
    ],
  }} />;
}
