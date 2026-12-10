import type { Metadata } from "next";
import { DispatchApplicationForm } from "@/components/DispatchApplicationForm";

const pageTitle = "Truck Dispatcher Jobs – Chicago Area | Yopo Expedite";
const pageDescription =
  "Apply for a truck dispatcher position with Yopo Expedite in the Chicago area. Send your experience and CV online in minutes.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "/apply-for-dispatch",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/apply-for-dispatch",
    siteName: "Yopo Expedite",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/yopo-truck.png",
        alt: "Yopo Expedite truck on the road",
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
  "Work with a reliable fleet and experienced drivers",
  "Direct, no-nonsense communication across the team",
  "Room to grow with a company that's expanding",
];

const nextSteps = [
  "We review your application and CV.",
  "A member of our team reaches out.",
  "We set up an interview and walk through next steps.",
];

export default function ApplyForDispatchPage() {
  return (
    <section className="bg-navy-50 pb-12 pt-28 sm:pb-16 sm:pt-32">
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <h1 className="font-display text-3xl font-semibold text-navy-950 sm:text-4xl">
            Apply for Dispatch
          </h1>
          <p className="mt-3 text-base leading-relaxed text-navy-700">
            Tell us about your dispatch experience and upload your CV. Our
            team will follow up to discuss next steps.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div className="order-last space-y-8 lg:order-first">
            <div className="rounded-2xl border border-navy-900/10 bg-white p-7">
              <h2 className="font-display text-lg font-semibold text-navy-950">
                Why Dispatch With Us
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
            <DispatchApplicationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
