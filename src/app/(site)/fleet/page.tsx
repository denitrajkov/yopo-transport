import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { siteConfig } from "@/lib/data";
import { pageMetadata, PageSchema } from "@/lib/seo";

const title = "Dry Van Fleet & Carrier Safety";
export const metadata = pageMetadata("/fleet", title + " | Yopo Expedite",
  "Review Yopo Expedite's 53-foot dry vans, verify our USDOT and MC numbers, and check equipment needs with dispatch in Markham, Illinois.", "/images/trucks.png");

export default function Fleet() {
  return (
    <>
      <PageSchema path="/fleet" name={title} />
      <section className="bg-navy-950 pb-16 pt-36 text-white">
        <div className="container-page">
          <h1 className="font-display text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl">Yopo Expedite Inc. operates 53-foot dry vans from Markham in the Chicago area. Our dispatch team coordinates pickups and deliveries across the United States.</p>
        </div>
      </section>
      <section className="bg-white py-20 text-navy-950">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <Image src="/images/yopo-truck.webp" alt="Yopo Expedite truck outside the company office" width={900} height={720} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-5/4 w-full rounded-3xl object-cover" />
          <div className="space-y-5 leading-relaxed">
            <h2 className="font-display text-2xl font-semibold">Before a truck arrives</h2>
            <p>Check dock access and turning space for a tractor and trailer. Tell dispatch about restricted entrances, appointment rules and any special loading or securement needs. Review our <Link className="underline" href="/services/dry-van">dry van loading guidance</Link> for freight dimensions and packaging.</p>
            <h2 className="font-display text-2xl font-semibold">Safety and compliance checks</h2>
            <p>Match the legal name, address and phone on your carrier packet to the <a className="underline" href={siteConfig.fmcsa}>FMCSA snapshot for USDOT 2435654 and MC 675808</a>. Check current operating authority and request insurance documentation for your shipment.</p>
            <p><Link className="underline" href="/for-brokers">Broker resources</Link> &middot; <Link className="underline" href="/for-shippers">Shipper resources</Link></p>
            <Button href="/contact" variant="primary">Request a Quote</Button>
            <p className="border-t border-navy-900/10 pt-5 text-sm text-navy-700">
              Owner operator with at least 2 years of driving experience?{" "}
              <Link className="font-semibold text-purple-700 underline" href="/become-a-driver">
                Review route options and apply online
              </Link>. Ask recruiting about equipment requirements for your preferred lanes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
