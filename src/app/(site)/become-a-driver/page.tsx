import { pageMetadata, PageSchema } from "@/lib/seo";
import { BecomeDriverForm } from "@/components/BecomeDriverForm";
import { Button } from "@/components/Button";
import { siteConfig } from "@/lib/data";

const heading = "Owner Operator Opportunities at Yopo Expedite";
const pageTitle = "Owner Operator Trucking Jobs | Yopo Expedite";
const pageDescription =
  "Explore owner operator opportunities with Yopo Expedite. Local, regional and OTR routes. Minimum 2 years of driving experience. Apply online today.";

export const metadata = pageMetadata("/become-a-driver", pageTitle, pageDescription,
  "/images/yopo-truck.png", "Yopo Expedite driver's truck on the road");

const routes = [
  ["Local", "Share your home base and how far you can travel to the first pickup."],
  ["Regional", "Tell us which states you prefer to run, including any Midwest lanes you know well."],
  ["Over the road (OTR)", "Discuss longer U.S. routes and how much time you prefer to spend on the road."],
];

const questions = [
  {
    question: "How can I check for local CDL A routes near Chicago?",
    answer: "Call recruiting with your home ZIP code and preferred pickup radius. Local routes in Illinois and regional lanes across the Midwest depend on current freight needs.",
  },
  {
    question: "Can I apply for a company driver position here?",
    answer: "This application is for owner operators only. For questions about other driving roles, contact recruiting before uploading a license.",
  },
  {
    question: "What do I need to apply?",
    answer: "Have your contact information, date of birth, completed years of driving experience and a readable copy of your CDL ready. You can ask recruiting about license class and equipment requirements before applying.",
  },
  {
    question: "How do I check rates and settlement terms?",
    answer: "Ask recruiting about the rate for the lane you’re considering, how pay is calculated, which deductions may apply and when settlements are issued.",
  },
  {
    question: "What happens after I apply?",
    answer: "You’ll see a confirmation page when your application is received. Our team reviews your experience and CDL. If there’s a potential match, you can discuss routes, equipment and onboarding with recruiting.",
  },
];

export default function BecomeADriverPage() {
  return (
    <>
      <PageSchema path="/become-a-driver" name={heading} />
      <section className="bg-navy-50 pb-12 pt-28 sm:pb-16 sm:pt-32">
        <div className="container-page">
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
            <div className="min-w-0 rounded-2xl border border-navy-900/10 bg-white p-5 sm:p-9 lg:order-last">
              <h1 className="font-display text-balance text-3xl font-semibold text-navy-950">{heading}</h1>
              <p className="mt-4 leading-relaxed text-navy-700">
                This application is for owner operators with <strong>at least 2 years of driving experience</strong>.
                Local, regional and OTR routes depend on availability in your area.
              </p>
              <p className="mb-6 mt-3 text-sm leading-relaxed text-navy-700">
                Have your CDL ready to upload.{" "}
                <a href="#recruiting" className="font-semibold text-purple-700 underline underline-offset-2">
                  Ask recruiting about routes and rates
                </a>
              </p>
              <BecomeDriverForm />
            </div>
            <div className="min-w-0 space-y-6">
              <section className="rounded-2xl border border-navy-900/10 bg-white p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-navy-950">
                  Which routes fit your schedule?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-700">
                  Based in Markham, Illinois, just outside Chicago, we coordinate freight across the
                  United States. When you speak with recruiting, start with where you want to drive.
                </p>
                <ul className="mt-4 space-y-3">
                  {routes.map(([name, detail]) => (
                    <li key={name} className="flex items-start gap-3 text-sm leading-relaxed text-navy-700">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-500" />
                      <span><strong className="text-navy-950">{name}.</strong> {detail}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="recruiting" tabIndex={-1} className="scroll-mt-24 rounded-2xl bg-navy-950 p-6 sm:p-7">
                <h2 className="font-display text-lg font-semibold text-white">Talk to recruiting</h2>
                <p className="mt-3 text-sm leading-relaxed text-navy-200">
                  Call and ask for recruiting to check current lanes, rates and settlement terms.
                  Upload your CDL only through the application form.
                </p>
                <div className="mt-3 flex flex-col items-start font-semibold text-purple-200">
                  <a className="py-2 hover:underline" href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}>{siteConfig.phone}</a>
                  <a className="max-w-full py-2 wrap-anywhere hover:underline" href={`mailto:${siteConfig.careersEmail}`}>{siteConfig.careersEmail}</a>
                </div>
              </section>

              <section className="rounded-2xl border border-navy-900/10 bg-white p-6 sm:p-7">
                <h2 className="font-display mb-3 text-lg font-semibold text-navy-950">
                  Owner operator application FAQs
                </h2>
                {questions.map(({ question, answer }) => (
                  <details key={question} className="border-t border-navy-900/10 text-sm leading-relaxed">
                    <summary className="cursor-pointer py-3 font-semibold text-navy-900 marker:text-purple-600">
                      {question}
                    </summary>
                    <p className="pb-4 text-navy-700">{answer}</p>
                  </details>
                ))}
                <Button href="#application" className="mt-4">Apply Now</Button>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
