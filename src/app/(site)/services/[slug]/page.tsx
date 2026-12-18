import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { services, siteConfig } from "@/lib/data";
import { pageMetadata, PageSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService({ params }: Props) {
  const { slug } = await params;
  return services.find(service => service.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const service = await getService(props);
  return pageMetadata("/services/" + service.slug, service.heading + " | Yopo Expedite",
    service.shortDescription + " Request a quote from Yopo Expedite in Markham, IL.", service.image);
}

export default async function ServicePage(props: Props) {
  const service = await getService(props);
  return (
    <>
      <PageSchema path={"/services/" + service.slug} name={service.heading} service={service.description} />
      <section className="relative bg-navy-950 pb-16 pt-36 text-white">
        <Image src={service.image} alt="" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover opacity-30" />
        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="text-sm">
            <Link href="/">Home</Link> / <Link href="/services">Services</Link> / {service.name}
          </nav>
          <h1 className="font-display mt-6 max-w-3xl text-4xl font-semibold sm:text-5xl">{service.heading}</h1>
          <p className="my-6 max-w-2xl text-lg">{service.description}</p>
          <Button href="/contact" variant="primary">Request a Quote</Button>
        </div>
      </section>
      <section className="bg-white py-20 text-navy-950">
        <div className="container-page grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-5 leading-relaxed">
            <h2 className="font-display text-3xl font-semibold">Planning your shipment</h2>
            <p>{service.preparation}</p>
            <p>Our team in Markham, Illinois coordinates Chicago-area, Midwest and nationwide freight.
              Call <a className="underline" href="tel:+17085504407">{siteConfig.phone}</a> to confirm availability on your lane.</p>
            <h2 className="font-display pt-4 text-2xl font-semibold">{service.question}</h2>
            <p>{service.answer}</p>
          </div>
          <aside className="rounded-2xl bg-navy-50 p-7">
            <h2 className="font-display mb-4 text-xl font-semibold">Compare freight services</h2>
            {services.filter(item => item.slug !== service.slug).map(item => (
              <Link key={item.slug} className="block py-2 text-purple-800 underline" href={"/services/" + item.slug}>{item.name}</Link>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
