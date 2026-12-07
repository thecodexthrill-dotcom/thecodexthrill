import type { Metadata } from "next";
import { CostEstimatorPage } from "@/components/pages/CostEstimatorPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Pricing & Software Cost Estimator",
  "Transparent fixed-sprint pricing models and interactive scope estimation in INR and USD for custom software, web apps, mobile apps, and AI platforms.",
  "/pricing",
);

export default function Page() {
  return <CostEstimatorPage />;
}
