import type { Metadata } from "next";
import { BlogHero } from "@/components/site/blog-hero";
import { ArticleIndex } from "@/components/site/article-index";
import { getPublishedArticles } from "@/lib/cms-public";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Insights",
  "Perspectives on product thinking and software engineering.",
  "/blog",
);

export default async function BlogPage() {
  const articles = await getPublishedArticles();

  return (
    <>
      <BlogHero />
      <section className="content-section container-shell"><ArticleIndex initialArticles={articles} /></section>
    </>
  );
}
