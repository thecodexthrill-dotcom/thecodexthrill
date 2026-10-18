import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PublicPortfolioDetail } from "@/components/site/public-portfolio-detail";
import { getPublishedCaseStudies, getPublishedCaseStudyBySlug } from "@/lib/cms-public";
import { portfolioProjects } from "@/lib/public-content";
import {
  getPageMetadata,
  getCaseStudyStructuredData,
  getBreadcrumbStructuredData,
} from "@/lib/seo";

export async function generateStaticParams() {
  try {
    const projects = await getPublishedCaseStudies();
    return projects.map((project) => ({
      slug: project.slug,
    }));
  } catch {
    return portfolioProjects.map((project) => ({
      slug: project.slug,
    }));
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedCaseStudyBySlug(slug);

  if (!project) {
    return {
      title: "Not found",
      robots: { index: false, follow: false },
    };
  }

  return getPageMetadata(
    `${project.title} — Case Study`,
    project.summary,
    `/portfolio/${project.slug}`,
  );
}

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getPublishedCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbSchema = getBreadcrumbStructuredData([
    { name: "Home", path: "/" },
    { name: "Work", path: "/portfolio" },
    { name: project?.title || slug, path: `/portfolio/${slug}` },
  ]);
  const caseStudySchema = project
    ? getCaseStudyStructuredData({
        title: project.title,
        description: project.summary,
        path: `/portfolio/${project.slug}`,
      })
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            caseStudySchema ? [breadcrumbSchema, caseStudySchema] : [breadcrumbSchema],
          ).replace(/</g, "\\u003c"),
        }}
      />
      <PublicPortfolioDetail initialProject={project} slug={slug} />
    </>
  );
}
