import type { Metadata } from "next";
import { CostEstimatorPage } from "@/components/pages/CostEstimatorPage";

export const metadata: Metadata = {
  title: "Engineering Cost Estimator & Scope Calculator | TheCodexThrill",
  description: "Interactive scope calculator and cost estimator for custom web platforms, mobile apps, autonomous AI agents, and enterprise cloud infrastructure in INR & USD.",
};

export default function Page() {
  return <CostEstimatorPage />;
}
