import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, Cpu, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroBackgroundGrid } from "@/components/site/hero-background-grid";
import { HeroEngineeringConsole } from "@/components/site/hero-engineering-console";
import { HeroSlideshow } from "@/components/site/hero-slideshow";
import { CmsMediaErrorBoundary } from "@/components/site/cms-media-error-boundary";
import {
  defaultHeroSettings,
  defaultHeroSlides,
  type PublicHeroSettings,
  type PublicHeroSlide,
} from "@/lib/cms-public";

export function HeroEditorial({
  settings = defaultHeroSettings,
  slides = defaultHeroSlides,
}: {
  settings?: PublicHeroSettings;
  slides?: PublicHeroSlide[];
}) {
  const currentSettings = settings || defaultHeroSettings;
  const currentSlides = slides && slides.length > 0 ? slides : defaultHeroSlides;

  // Format title with intentional italic emphasis if applicable
  const renderTitle = () => {
    const titleText = currentSettings.title || "Software Engineering Built for What’s Next.";

    if (titleText.includes("Built for What’s Next")) {
      const parts = titleText.split("Built for What’s Next");
      return (
        <>
          {parts[0]}
          <br className="hero-title-break" />
          <em>Built for What’s Next.</em>
        </>
      );
    }

    if (titleText.includes("Scale.")) {
      const parts = titleText.split("Scale.");
      return (
        <>
          {parts[0]}
          <em>Scale.</em>
        </>
      );
    }

    return titleText;
  };

  return (
    <section aria-label="Introduction and Overview" className="hero-editorial-wrap">
      {/* Lightweight, High-Precision Technical Grid Background */}
      <HeroBackgroundGrid />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        {/* Two-Column Above-The-Fold Grid */}
        <div className="hero-two-column-layout">
          {/* Left Column: Value Proposition, Copy, CTAs, Trust Statement */}
          <div className="hero-content-col">
            <div className="hero-editorial-badge">
              <span className="badge-dot" />
              <span className="badge-text">
                {currentSettings.badgeText || "Enterprise Software & Cloud Architecture"}
              </span>
            </div>

            <h1 className="hero-editorial-title">{renderTitle()}</h1>

            <p className="hero-editorial-lead">
              {currentSettings.lead ||
                "We design, engineer and scale custom software, digital products, AI-powered solutions and cloud platforms that help businesses move forward with confidence."}
            </p>

            <div className="hero-editorial-actions">
              <Button asChild size="default" className="hero-primary-btn">
                <Link href={currentSettings.primaryCtaUrl || "/contact"}>
                  {currentSettings.primaryCtaLabel || "Start a Project"}{" "}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </Button>
              <Button asChild variant="secondary" className="hero-secondary-btn">
                <Link href={currentSettings.secondaryCtaUrl || "/portfolio"}>
                  {currentSettings.secondaryCtaLabel || "Explore Our Work"}{" "}
                  <ArrowUpRight aria-hidden="true" size={16} />
                </Link>
              </Button>
            </div>

            {/* Architecture Understated Trust Highlights */}
            <div className="hero-trust-pills">
              <div className="trust-pill">
                <ShieldCheck size={14} className="trust-pill-icon" />
                <span>Zero-Trust RLS</span>
              </div>
              <div className="trust-pill">
                <Cpu size={14} className="trust-pill-icon" />
                <span>Sub-50ms Latency</span>
              </div>
              <div className="trust-pill">
                <CheckCircle2 size={14} className="trust-pill-icon" />
                <span>Strict TypeScript</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Product & Engineering Architecture Console */}
          <div className="hero-visual-col">
            <HeroEngineeringConsole />
          </div>
        </div>

        {/* CMS Platform Showcase Slideshow (Preserves full CMS visual banner functionality) */}
        {currentSlides.length > 0 && (
          <CmsMediaErrorBoundary>
            <div style={{ marginTop: "clamp(36px, 5vw, 60px)" }}>
              <HeroSlideshow slides={currentSlides} />
            </div>
          </CmsMediaErrorBoundary>
        )}
      </div>
    </section>
  );
}
