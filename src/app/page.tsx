import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import {
  getPublishedFaqs,
  getPublishedProcessSteps,
  getPublishedServices,
} from "@/lib/cms-public";
import { getPublicCmsPagesSnapshot } from "@/lib/cms-public-snapshot";
import {
  getBreadcrumbStructuredData,
  getFaqStructuredData,
  getHowToStructuredData,
  getPageMetadata,
  getServiceCatalogStructuredData,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...getPageMetadata(
    "TheCodexThrill — India's Enterprise Web, Mobile App, CRM & AI Software Development Company",
    "TheCodexThrill (thecodexthrill.com) is an India-based software development company engineering Next.js web applications, iOS/Android mobile apps, CRM workflow automation, accessible UI/UX systems, technical SEO platforms, and autonomous AI agents with 100% IP ownership.",
    "/",
  ),
  title: {
    absolute:
      "TheCodexThrill — India's Enterprise Web, Mobile App, CRM & AI Software Development Company",
  },
};

export default async function Page() {
  const [initialCms, services, processSteps, faqs] = await Promise.all([
    getPublicCmsPagesSnapshot().catch(() => ({})),
    getPublishedServices().catch(() => []),
    getPublishedProcessSteps().catch(() => []),
    getPublishedFaqs().catch(() => []),
  ]);

  const jsonLdScripts = [
    getBreadcrumbStructuredData([{ name: "Home", path: "/" }]),
    ...(services.length > 0 ? [getServiceCatalogStructuredData(services)] : []),
    ...(processSteps.length > 0 ? [getHowToStructuredData(processSteps)] : []),
    ...(faqs.length > 0 ? [getFaqStructuredData(faqs)] : []),
  ];

  return (
    <>
      {jsonLdScripts.map((schema, idx) => (
        <script
          key={`home-schema-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <HomePage initialCms={initialCms} />
    </>
  );
}
