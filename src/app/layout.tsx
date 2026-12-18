import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/lib/data";
import { CookieConsent } from "@/components/CookieConsent";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { MetaPixel } from "@/components/MetaPixel";
import { JsonLd, organization, website, preview } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.name,
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  robots: { index: !preview, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": organization,
  name: "Yopo Expedite Inc.",
  alternateName: siteConfig.name,
  identifier: [
    { "@type": "PropertyValue", propertyID: "USDOT", value: "2435654" },
    { "@type": "PropertyValue", propertyID: "MC", value: "675808" },
  ],
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}/images/yopo-logo.png`,
  image: `${siteConfig.siteUrl}/images/yopo-logo.png`,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "15131 Kedzie Ave",
    addressLocality: "Markham",
    addressRegion: "IL",
    postalCode: "60428",
    addressCountry: "US",
  },
  areaServed: "United States",
  sameAs: [siteConfig.fmcsa],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col overflow-x-hidden bg-navy-950 font-sans antialiased">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "WebSite", "@id": website,
          name: siteConfig.name, url: siteConfig.siteUrl, publisher: { "@id": organization },
        }} />
        <GoogleAnalytics />
        <MetaPixel />
        {children}
        <Analytics />
        <CookieConsent />
      </body>
    </html>
  );
}