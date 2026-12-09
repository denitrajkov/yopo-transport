import type { Metadata } from "next";
import { BecomeDriverForm } from "@/components/BecomeDriverForm";
import { siteConfig } from "@/lib/data";

const pageTitle = "CDL Truck Driver Jobs – Chicago Area | Yopo Expedite";
const pageDescription =
  "CDL-A owner operator jobs in Chicago: 88% of gross, $10,000+ weekly gross potential, home on weekends & 24/7 dispatch. Apply online in minutes.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/become-a-driver",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/become-a-driver",
    siteName: "Yopo Expedite",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/yopo-truck.png",
        alt: "Yopo Expedite driver's truck on the road",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/yopo-truck.png"],
  },
};

const highlights = [
  "Consistent, well-planned routes and schedules",
  "Direct communication with dispatch — no runaround",
  "Modern, well-maintained equipment",
];

const jobTitle = "CDL-A Owner Operator – Chicago Area";

const introText =
  "Tell us about yourself and upload your CDL to be considered for driving positions based out of the Chicago area. Our recruiting team will follow up to discuss next steps.";

const earningsNote =
  "Earnings are gross potential and vary based on loads, miles, and availability.";

const nextSteps = [
  "We review your application and CDL.",
  "A member of our recruiting team reaches out.",
  "We walk through next steps and onboarding.",
];

type JobDetail = { value: string; label: string };

// Shown on the page AND used in the JobPosting description below, so the
// structured data never claims anything that isn't visible.
const jobDetails: JobDetail[] = [
  { value: "$10,000+", label: "Weekly Gross Potential" },
  { value: "88%", label: "Of Gross" },
  { value: "Home", label: "On Weekends" },
  { value: "24/7", label: "Dispatch Support" },
];

const jobPostingDescription = [
  `<p>${introText}</p>`,
  "<ul>",
  ...jobDetails.map((detail) => `<li>${detail.value} ${detail.label.toLowerCase()}</li>`),
  "</ul>",
  `<p>${earningsNote}</p>`,
  "<p>What happens next:</p>",
  "<ol>",
  ...nextSteps.map((step) => `<li>${step}</li>`),
  "</ol>",
].join("");

// Google for Jobs. Organization name/url/logo and the address mirror the
// Organization/LocalBusiness JSON-LD in src/app/layout.tsx.
// No baseSalary on purpose: pay is a % of gross, not a fixed salary.
const jobPostingJsonLd = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: jobTitle,
  description: jobPostingDescription,
  datePosted: "2026-12-01",
  validThrough: "2027-03-01T00:00",
  employmentType: "CONTRACTOR",
  hiringOrganization: {
    "@type": "Organization",
    name: siteConfig.name,
    sameAs: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/images/yopo-logo.png`,
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: "15131 Kedzie Ave",
      addressLocality: "Markham",
      addressRegion: "IL",
      postalCode: "60428",
      addressCountry: "US",
    },
  },
  directApply: true,
};

export default function BecomeADriverPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the HTML inside `description` can't close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jobPostingJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="bg-navy-950 pb-6 pt-24 sm:pt-28">
        <div className="container-page">
          <h1 className="font-display text-balance text-2xl font-semibold text-white sm:text-3xl">
            {jobTitle}
          </h1>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-navy-200">
            {jobDetails.map((detail) => (
              <li key={detail.label}>
                <span className="font-semibold text-purple-300">{detail.value}</span>{" "}
                {detail.label.toLowerCase()}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-navy-50 py-8 sm:py-12">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div className="order-last space-y-8 lg:order-first">
            <p className="text-xs text-navy-500">{earningsNote}</p>
            <div className="rounded-2xl border border-navy-900/10 bg-white p-7">
              <h2 className="font-display text-lg font-semibold text-navy-950">
                Why Drive With Us
              </h2>
              <ul className="mt-5 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-navy-700">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-navy-950 p-7">
              <h2 className="font-display text-lg font-semibold text-white">
                What Happens Next?
              </h2>
              <ol className="mt-5 space-y-3 text-sm text-navy-200">
                {nextSteps.map((step, index) => (
                  <li key={step}>
                    {index + 1}. {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

            <div className="rounded-2xl border border-navy-900/10 bg-white p-7 sm:p-9">
              <BecomeDriverForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}