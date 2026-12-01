import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { BecomeDriverForm } from "@/components/BecomeDriverForm";
import { siteConfig } from "@/lib/data";

const pageTitle = "CDL Truck Driver Jobs – Chicago Area | Yopo Expedite";
const pageDescription =
  "Now hiring CDL-A truck drivers in the Chicago area. Competitive pay, steady miles, modern equipment, and a safety-first team that has your back. Apply today.";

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

const iconProps = {
  className: "h-6 w-6",
  strokeWidth: 1.75,
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

type JobDetail = {
  value: string;
  label: string;
  icon: ReactNode;
  /** Wording for the JobPosting description; defaults to "<value> <label>". */
  summary?: string;
};

// Shown on the page AND used in the JobPosting description below, so the
// structured data never claims anything that isn't visible.
const jobDetails: JobDetail[] = [
  {
    value: "$10,000+",
    label: "Weekly Gross Potential",
    icon: (
      <svg {...iconProps}>
        <rect x="2.5" y="6" width="19" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.75" />
        <path strokeLinecap="round" d="M6 9.5v5M18 9.5v5" />
      </svg>
    ),
  },
  {
    value: "88%",
    label: "Of Gross",
    icon: (
      <svg {...iconProps}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v18M16.5 7.5c-.6-1.5-2.3-2.5-4.5-2.5-2.6 0-4.5 1.4-4.5 3.4 0 4.6 9 2.6 9 7.2 0 2-1.9 3.4-4.5 3.4-2.3 0-4-1-4.6-2.6"
        />
      </svg>
    ),
  },
  {
    value: "~1 Week",
    label: "Home Time",
    // Same wording as the driver chatbot (src/lib/chatbot.ts).
    summary: "Around a week of home time",
    icon: (
      <svg {...iconProps}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 11 12 4l8.5 7" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 9.5V20h13V9.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20v-5.5h4V20" />
      </svg>
    ),
  },
  {
    value: "24/7",
    label: "Dispatch Support",
    icon: (
      <svg {...iconProps}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 14v-2a8 8 0 0 1 16 0v2" />
        <rect x="3" y="13.5" width="4" height="6" rx="1.5" />
        <rect x="17" y="13.5" width="4" height="6" rx="1.5" />
        <path strokeLinecap="round" d="M19 19.5c0 1.4-1.6 2-4 2h-2" />
      </svg>
    ),
  },
];

const jobPostingDescription = [
  `<p>${introText}</p>`,
  "<ul>",
  ...jobDetails.map(
    (detail) => `<li>${detail.summary ?? `${detail.value} ${detail.label.toLowerCase()}`}</li>`,
  ),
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
      <section className="relative flex min-h-[50vh] items-end overflow-hidden bg-navy-950 pb-16 pt-32">
        <div className="absolute inset-0">
          <Image
            src="/images/yopo-truck.png"
            alt="Yopo Expedite driver's truck on the road"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-950/50" />
        </div>
        <div className="container-page relative">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-purple-300">
            Become a Driver
          </span>
          <h1 className="font-display text-balance max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Drive With Yopo Expedite
          </h1>
          <p className="mt-5 max-w-xl text-balance text-base leading-relaxed text-navy-100/85 sm:text-lg">
            {introText}
          </p>
        </div>
      </section>

      <section aria-labelledby="job-details-heading" className="bg-navy-950 pb-20 pt-4 sm:pb-24">
        <div className="container-page">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-300">
            Job Details
          </span>
          <h2
            id="job-details-heading"
            className="font-display mt-3 text-balance text-2xl font-semibold text-white sm:text-3xl"
          >
            {jobTitle}
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {jobDetails.map((detail) => (
              <li
                key={detail.label}
                className="rounded-2xl border border-purple-500/30 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-purple-500/60"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
                  {detail.icon}
                </div>
                <p className="font-display mt-6 text-4xl font-semibold text-white sm:text-5xl">
                  {detail.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-navy-300 sm:text-sm">
                  {detail.label}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-navy-300">{earningsNote}</p>
        </div>
      </section>

      <section className="bg-navy-50 py-24 sm:py-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div className="space-y-8">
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