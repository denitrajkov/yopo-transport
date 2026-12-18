import { pageMetadata, PageSchema } from "@/lib/seo";
import { BecomeDriverForm } from "@/components/BecomeDriverForm";

const pageTitle = "CDL Truck Driver Jobs – Chicago Area | Yopo Expedite";
const pageDescription =
  "Apply for CDL Class A owner operator opportunities with Yopo Expedite in the Chicago area. Share your experience and CDL with our recruiting team.";

export const metadata = pageMetadata("/become-a-driver", pageTitle, pageDescription,
  "/images/yopo-truck.png", "Yopo Expedite driver's truck on the road");

const highlights = [
  "Consistent, well-planned routes and schedules",
  "Direct communication with dispatch — no runaround",
  "Modern, well-maintained equipment",
];

const nextSteps = [
  "We review your application and CDL.",
  "A member of our recruiting team reaches out.",
  "We walk through next steps and onboarding.",
];

export default function BecomeADriverPage() {
  return (
    <>
      <PageSchema path="/become-a-driver" name={pageTitle.split(" | ")[0]} />
      <section className="bg-navy-50 pb-12 pt-28 sm:pb-16 sm:pt-32">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <div className="lg:order-last rounded-2xl border border-navy-900/10 bg-white p-7 sm:p-9">
              <h1 className="font-display text-3xl font-semibold text-navy-950">CDL Class A Owner Operator Application</h1>
              <p className="my-5 text-navy-700">Apply for Chicago-area driving opportunities. Upload your CDL and tell our recruiting team about your experience.</p>
              <BecomeDriverForm />
            </div>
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
          </div>
        </div>
      </section>
    </>
  );
}