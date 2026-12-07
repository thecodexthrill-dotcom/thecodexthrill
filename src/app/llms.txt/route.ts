import { NextResponse } from "next/server";
import {
  getPublishedCaseStudies,
  getPublishedFaqs,
  getPublishedIndustries,
  getPublishedProcessSteps,
  getPublishedServices,
} from "@/lib/cms-public";
import { SITE_ORIGIN } from "@/lib/site-origin";

export const revalidate = 3600;

export async function GET() {
  const [services, processSteps, industries, faqs, caseStudies] = await Promise.all([
    getPublishedServices().catch(() => []),
    getPublishedProcessSteps().catch(() => []),
    getPublishedIndustries().catch(() => []),
    getPublishedFaqs().catch(() => []),
    getPublishedCaseStudies().catch(() => []),
  ]);

  const lines: string[] = [
    "# TheCodexThrill (India)",
    "",
    `> Official Website: ${SITE_ORIGIN}`,
    "> Country: India (geo.region: IN)",
    "> Identity Note: TheCodexThrill (thecodexthrill.com) is an India-based enterprise software, web platform, mobile application, CRM automation, UI/UX accessibility, and autonomous AI engineering company.",
    "",
    "## Core Guarantees",
    "- 100% Client Intellectual Property & Git Repository Ownership",
    "- 6-Month (180-Day) Active Post-Delivery Code Warranty & SLA",
    "- Zero-Trust Multi-Tenant PostgreSQL Row-Level Security (RLS)",
    `- Public Deliverable & Warranty Verification Registry: ${SITE_ORIGIN}/verify`,
    `- Interactive Project Cost Estimator (INR / USD): ${SITE_ORIGIN}/estimator`,
    "",
    "## Primary Pages",
    `- Home: ${SITE_ORIGIN}/`,
    `- Services Directory: ${SITE_ORIGIN}/services`,
    `- Portfolio & Case Studies: ${SITE_ORIGIN}/portfolio`,
    `- Pricing & Cost Estimator: ${SITE_ORIGIN}/pricing`,
    `- About TheCodexThrill India: ${SITE_ORIGIN}/about`,
    `- Careers: ${SITE_ORIGIN}/careers`,
    `- Deliverable Verification Portal: ${SITE_ORIGIN}/verify`,
    `- Contact India Engineering Desk: ${SITE_ORIGIN}/contact`,
    "",
    "## Engineering Services",
    ...services.map(
      (s) => `- **${s.title}** (${SITE_ORIGIN}/services/${s.slug}): ${s.short || s.description}`,
    ),
    "",
    "## Structured Software Delivery Lifecycle",
    ...processSteps.map(
      (step) =>
        `- **${step.stepNumber} · ${step.name}** (${step.duration}): ${step.summary} (Quality Gate: ${step.qualityGate})`,
    ),
    "",
    "## Industries & Compliance Focus",
    ...industries.map(
      (ind) => `- **${ind.title}** (${ind.metrics}): ${ind.solution}`,
    ),
    "",
    "## Featured Case Studies",
    ...caseStudies.map(
      (cs) => `- **${cs.title}** (${SITE_ORIGIN}/portfolio/${cs.slug}): ${cs.summary}`,
    ),
    "",
    "## Frequently Asked Questions (Direct Answers)",
    ...faqs.flatMap((f) => [`### ${f.question}`, f.answer, ""]),
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
