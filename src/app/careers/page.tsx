import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/CareersPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Careers & Engineering Collective",
  "Join TheCodexThrill's India-based and remote software engineering collective building web platforms, mobile applications, and autonomous AI systems.",
  "/careers",
);

export default function Page() {
  return <CareersPage />;
}
