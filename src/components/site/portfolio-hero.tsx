"use client";

import { ShieldCheck, Cpu, CheckCircle2, GitMerge } from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

export function PortfolioHero() {
  return (
    <section aria-label="Selected Engineering Work" className="portfolio-hero-wrap">
      <AmbientEngineeringBackground density="sparse" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <div className="portfolio-hero-content">
          <div className="hero-editorial-badge">
            <span className="badge-dot" />
            <span className="badge-text">Digital Product Showcase</span>
          </div>

          <h1 className="portfolio-hero-title">
            <AnimatedText text="Engineered Systems & Digital Products." highlightWord="Engineered" />
          </h1>

          <p className="portfolio-hero-lead">
            A comprehensive index of mission-critical platforms, SaaS products, cloud architectures, and autonomous AI systems built with verifiable performance and cryptographic security.
          </p>

          {/* Verified Engineering Standards Strip */}
          <div className="portfolio-standards-grid">
            <div className="standard-metric-card">
              <div className="standard-icon-wrap">
                <ShieldCheck size={18} />
              </div>
              <div>
                <strong>Zero-Trust RLS</strong>
                <span>Database Tenant Isolation</span>
              </div>
            </div>

            <div className="standard-metric-card">
              <div className="standard-icon-wrap">
                <Cpu size={18} />
              </div>
              <div>
                <strong>Sub-50ms Edge TTFB</strong>
                <span>Streaming React Server Components</span>
              </div>
            </div>

            <div className="standard-metric-card">
              <div className="standard-icon-wrap">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <strong>Strict Type Safety</strong>
                <span>Zero Unchecked Runtime Boundaries</span>
              </div>
            </div>

            <div className="standard-metric-card">
              <div className="standard-icon-wrap">
                <GitMerge size={18} />
              </div>
              <div>
                <strong>Deterministic CI/CD</strong>
                <span>Automated Reversible Migrations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
