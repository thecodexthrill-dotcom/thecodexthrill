import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Terminal, Cpu, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

import { HeroEditorial } from "@/components/site/hero-editorial";
import { TrustPrinciplesStrip } from "@/components/site/trust-principles-strip";
import { CapabilitiesEditorial } from "@/components/site/capabilities-editorial";
import { FeaturedWorkEditorial } from "@/components/site/featured-work-editorial";
import { TechStackMatrix } from "@/components/site/tech-stack-matrix";
import { EngineeringProcess } from "@/components/site/engineering-process";
import { IndustriesEditorial } from "@/components/site/industries-editorial";
import { EngineeringFaq } from "@/components/site/engineering-faq";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { getFaqStructuredData, getPageMetadata } from "@/lib/seo";
import {
  getPublishedHeroSettings,
  getPublishedHeroSlides,
  getPublishedCapabilities,
  getPublishedProcessSteps,
  getPublishedIndustries,
  getPublishedTechStack,
  getPublishedFaqs,
  getPublishedCaseStudies,
} from "@/lib/cms-public";

export const metadata: Metadata = getPageMetadata(
  "TheCodexThrill — Engineering Digital Products That Scale",
  "TheCodexThrill architects and builds high-performance web applications, enterprise platforms, autonomous AI systems, and mission-critical cloud software.",
  "/",
);

export default async function HomePage() {
  const [
    heroSettings,
    heroSlides,
    capabilities,
    processSteps,
    industries,
    techStack,
    faqs,
    caseStudies,
  ] = await Promise.all([
    getPublishedHeroSettings(),
    getPublishedHeroSlides(),
    getPublishedCapabilities(),
    getPublishedProcessSteps(),
    getPublishedIndustries(),
    getPublishedTechStack(),
    getPublishedFaqs(),
    getPublishedCaseStudies(),
  ]);

  const faqSchema = faqs.length > 0 ? getFaqStructuredData(faqs) : null;

  return (
    <>
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      {/* A. Hero & Main Value Proposition (Two-Column with Architecture Console) */}
      <HeroEditorial settings={heroSettings} slides={heroSlides} />

      {/* B. Trust and Engineering Principles */}
      <TrustPrinciplesStrip />

      {/* C. Core Engineering Services & Capabilities */}
      <CapabilitiesEditorial capabilities={capabilities} />

      {/* D. Featured Projects & Case Studies */}
      <FeaturedWorkEditorial projects={caseStudies} />

      {/* E. Technology & Engineering Capabilities Matrix */}
      <TechStackMatrix items={techStack} />

      {/* F. Development Process (7-Stage Methodology) */}
      <EngineeringProcess steps={processSteps} />

      {/* G. Strategic Industry Verticals & Why Choose TheCodexThrill */}
      <IndustriesEditorial industries={industries} />

      {/* Engineering FAQs */}
      <EngineeringFaq faqs={faqs} />

      {/* H. Final Project Conversion Call to Action */}
      <section className="section-final-conversion">
        <div className="container-shell">
          <ScrollReveal variant="fade-up">
            <div className="conversion-card">
              <div className="conversion-content">
                <div className="conversion-badge">
                  <span className="badge-dot" />
                  <span>Next Release Window Opening</span>
                </div>
                <h2 className="conversion-title">
                  Let&apos;s Architect Your Next <em>Breakthrough Platform.</em>
                </h2>
                <p className="conversion-desc">
                  Whether you need a full greenfield product built from first schema, a legacy system modernized without downtime, or practical AI agents embedded into your workflows—we bring senior engineering firepower to your team.
                </p>
                <div className="conversion-actions">
                  <Button asChild size="default" className="conversion-primary-btn">
                    <Link href="/contact">
                      Start a Project <ArrowRight aria-hidden="true" size={16} />
                    </Link>
                  </Button>
                  <Button asChild variant="secondary" className="conversion-secondary-btn">
                    <Link href="/portfolio">
                      Explore Our Work <ArrowUpRight aria-hidden="true" size={16} />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="conversion-aside">
                <div className="conversion-audit-box">
                  <div className="audit-box-header">
                    <Terminal aria-hidden="true" size={16} />
                    <span>TheCodexThrill Guarantee</span>
                  </div>
                  <ul>
                    <li>
                      <ShieldCheck aria-hidden="true" size={15} />
                      <span>Zero-Trust database security policies by default</span>
                    </li>
                    <li>
                      <Cpu aria-hidden="true" size={15} />
                      <span>Strict 100% TypeScript compilation and automated tests</span>
                    </li>
                    <li>
                      <Terminal aria-hidden="true" size={15} />
                      <span>Full IP and source code repository ownership transferred</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
