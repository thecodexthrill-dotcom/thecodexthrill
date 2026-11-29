import type { Metadata } from "next";
import { CaseStudiesPage } from "@/components/pages/CaseStudiesPage";

export const metadata: Metadata = {
  title: "Portfolio & Verified Deliveries | TheCodexThrill",
  description: "Explore battle-tested web platforms, cross-platform mobile apps, autonomous AI agent pipelines, and high-security SaaS systems engineered and launched by TheCodexThrill.",
};

export default function Page() {
  return <CaseStudiesPage />;
}
