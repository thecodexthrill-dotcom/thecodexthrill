import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Web, Mobile, CRM, UI/UX & AI Engineering Services",
  "Full-stack web applications, iOS/Android mobile apps, CRM workflow automation, WCAG-accessible UI/UX systems, technical SEO, and autonomous AI engineering in India.",
  "/services",
);

export default function Page() {
  return <ServicesPage />;
}
