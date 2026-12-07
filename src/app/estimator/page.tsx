import type { Metadata } from "next";
import { CostEstimatorPage } from "@/components/pages/CostEstimatorPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Engineering Cost Estimator & Scope Calculator",
  "Interactive scope calculator and sprint estimator for custom web platforms, mobile apps, CRM automation, and autonomous AI systems in INR & USD.",
  "/estimator",
);

export default function Page() {
  return <CostEstimatorPage />;
}
