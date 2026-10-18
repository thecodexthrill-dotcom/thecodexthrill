import type { Metadata } from "next";
import { PortfolioShowcase } from "@/components/site/portfolio-showcase";
import { PortfolioHero } from "@/components/site/portfolio-hero";
import { getPublishedCaseStudies } from "@/lib/cms-public";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Portfolio",
  "Explore selected digital products and software work from TheCodexThrill.",
  "/portfolio",
);

export default async function PortfolioPage() {
  const projects = await getPublishedCaseStudies();

  return (
    <>
      <PortfolioHero />
      <section className="content-section container-shell">
        <PortfolioShowcase initialProjects={projects} />
      </section>
    </>
  );
}
