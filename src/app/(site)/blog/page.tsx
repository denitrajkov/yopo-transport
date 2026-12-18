import { pageMetadata, PageSchema } from "@/lib/seo";
import { blogCategories, getFeaturedPost, getGridPosts } from "@/lib/blog";
import { BlogHero } from "@/components/blog/BlogHero";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { BlogExplorer } from "@/components/blog/BlogExplorer";

const pageTitle = "Trucking & Freight Insights Blog | Yopo Expedite";
const pageDescription =
  "Tips and insights on freight transportation, fleet safety, and logistics from Yopo Expedite, a Chicago-area trucking company.";

export const metadata = pageMetadata("/blog", pageTitle, pageDescription,
  "https://images.unsplash.com/photo-1774116196662-a9e1e4fa1612?q=80&w=2200&auto=format&fit=crop", "Freight truck silhouetted against mountains at dusk");

export default function BlogPage() {
  const featuredPost = getFeaturedPost();
  const gridPosts = getGridPosts();

  return (
    <>
      <PageSchema path="/blog" name={pageTitle.split(" | ")[0]} />
      <BlogHero />

      <section className="bg-navy-50 py-20 sm:py-24">
        <div className="container-page">
          <FeaturedPost post={featuredPost} />
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <BlogExplorer posts={gridPosts} categories={blogCategories} />
        </div>
      </section>
    </>
  );
}