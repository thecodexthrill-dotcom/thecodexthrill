import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "About TheCodexThrill — India's Software, Web, Mobile & AI Studio",
  "TheCodexThrill is an India-based enterprise software engineering studio delivering high-performance web platforms, mobile apps, CRM automation, and autonomous AI systems.",
  "/about",
);

export default function Page() {
  return <AboutPage />;
}
