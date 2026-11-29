import type { Metadata } from "next";
import { CostEstimatorPage } from "@/components/pages/CostEstimatorPage";

export const metadata: Metadata = {
  title: "Pricing & Cost Estimator | TheCodexThrill",
  description: "Transparent pricing models and scope estimation for enterprise software development and IT infrastructure.",
};

export default function Page() {
  return <CostEstimatorPage />;
}
