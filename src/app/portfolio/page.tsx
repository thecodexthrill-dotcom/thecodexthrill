import type { Metadata } from "next";
import { CaseStudiesPage } from "@/components/pages/CaseStudiesPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Portfolio & Verified Software Deliveries",
  "Explore production web platforms, cross-platform mobile apps, CRM workflows, and autonomous AI agent systems engineered in India by TheCodexThrill.",
  "/portfolio",
);

export default function Page() {
  return <CaseStudiesPage />;
}
