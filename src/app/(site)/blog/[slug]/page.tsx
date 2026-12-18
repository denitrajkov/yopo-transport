import { pageMetadata, PageSchema, JsonLd, organization } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  blogPosts,
  formatBlogDate,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";
import { siteConfig } from "@/lib/data";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { BlogCTA } from "@/components/blog/BlogCTA";
import { RelatedPosts } from "@/components/blog/RelatedPosts";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export const dynamicParams = false;

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return pageMetadata("/blog/" + slug, post.title + " | Yopo Expedite",
    post.metaDescription, post.image, post.imageAlt, post.date);
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post, 3);
  const postUrl = `${siteConfig.siteUrl}/blog/${post.slug}`;

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    "@id": postUrl + "#article",
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@id": organization,
      "@type": "Organization",
      name: "Yopo Expedite Inc.",
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.siteUrl}/images/yopo-logo.png`,
      },
    },
    image: post.image,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
  };

  return (
    <>
      <PageSchema path={"/blog/" + slug} name={post.title} />
      <JsonLd data={blogPostingJsonLd} />
      <section className="bg-navy-50 pb-14 pt-32 sm:pt-36">
        <div className="container-page">
          <nav aria-label="Breadcrumb" className="text-xs text-navy-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-purple-600">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-purple-600">
                  Blog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="max-w-[220px] truncate text-navy-700" aria-current="page">
                {post.title}
              </li>
            </ol>
          </nav>

          <span className="mt-6 inline-block text-xs font-semibold uppercase tracking-[0.15em] text-purple-600">
            {post.category}
          </span>
          <h1 className="font-display text-balance mt-3 max-w-3xl text-3xl font-semibold leading-tight text-navy-950 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-navy-600">
            <span>{post.author}</span>
            <span aria-hidden>&middot;</span>
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <span aria-hidden>&middot;</span>
            <span>{post.readingTime}</span>
          </div>
        </div>
      </section>

      <div className="container-page">
        <div className="relative -mt-6 h-72 w-full overflow-hidden rounded-3xl shadow-2xl shadow-navy-950/20 sm:h-96 lg:h-[480px]">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            loading="eager"
            fetchPriority="high"
            quality={65}
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <article className="bg-white py-16 sm:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <BlogArticle content={post.content} />
            <p className="mt-8 text-navy-800">
              {["Safety", "Maintenance", "Fleet Management"].includes(post.category) ?
                <Link className="underline" href="/fleet">Review our equipment and carrier safety information</Link> :
                <Link className="underline" href="/services/freight-transportation">Plan a nationwide freight shipment</Link>}
            </p>
            {["Safety", "Maintenance", "Fuel & Costs"].includes(post.category) && (
              <p className="mt-4 text-navy-800">
                Run your own truck?{" "}
                <Link className="font-semibold text-purple-700 underline" href="/become-a-driver">
                  Explore owner operator routes and apply at Yopo Expedite
                </Link>.
              </p>
            )}
          </div>

          <div className="mx-auto mt-16 max-w-3xl">
            <BlogCTA />
          </div>
        </div>
      </article>

      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="container-page">
          <RelatedPosts posts={relatedPosts} />
        </div>
      </section>
    </>
  );
}
