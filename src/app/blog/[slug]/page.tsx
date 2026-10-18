import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import { ArticleHero } from "@/components/site/article-hero";
import { articles } from "@/lib/public-content";
import { getPublishedArticles, getPublishedArticleBySlug } from "@/lib/cms-public";
import {
  getPageMetadata,
  getArticleStructuredData,
  getBreadcrumbStructuredData,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  try {
    const allArticles = await getPublishedArticles();
    return allArticles.map(({ slug }) => ({ slug }));
  } catch {
    return articles.map(({ slug }) => ({ slug }));
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) {
    return { title: "Not found", robots: { index: false, follow: false } };
  }
  return getPageMetadata(
    article.seoTitle || article.title,
    article.seoDescription || article.excerpt,
    `/blog/${article.slug}`,
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getPublishedArticleBySlug(slug);
  if (!article) notFound();

  const breadcrumbSchema = getBreadcrumbStructuredData([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/blog" },
    { name: article.title, path: `/blog/${article.slug}` },
  ]);
  const articleSchema = getArticleStructuredData({
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    path: `/blog/${article.slug}`,
    datePublished: article.publishedAt ? article.publishedAt.slice(0, 10) : undefined,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbSchema, articleSchema]).replace(/</g, "\\u003c"),
        }}
      />
      <ArticleHero
        title={article.title}
        category={article.category}
        excerpt={article.excerpt}
        readingTime={article.readingTime}
        publishedAt={article.publishedAt ?? undefined}
      />
      <article className="section section-muted">
        <div className="article-body container-shell">
          {article.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <div className="article-endnote"><span>Build. Innovate. Deploy. Scale.</span><Link className="text-link" href="/contact">Continue the conversation <ArrowRight size={15} /></Link></div>
        </div>
      </article>
      <div className="container-shell back-link-row"><Link className="text-link" href="/blog"><ArrowLeft size={15} /> All insights</Link></div>
    </>
  );
}
