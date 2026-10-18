"use client";

import { ShieldCheck, FileCheck, Layers, GitPullRequest } from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

export function PricingHero() {
  return (
    <section aria-label="Transparent Engagement Models" className="pricing-hero-wrap">
      <AmbientEngineeringBackground density="sparse" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <div className="pricing-hero-content">
          <div className="hero-editorial-badge">
            <span className="badge-dot" />
            <span className="badge-text">Transparent Commercial Models</span>
          </div>

          <h1 className="pricing-hero-title">
            <AnimatedText text="Clear Scope. Thoughtful Investment." highlightWord="Investment." />
          </h1>

          <p className="pricing-hero-lead">
            Every product challenge has distinct technical constraints. We scope every engagement with architectural precision: transparent milestone deliverables, complete IP ownership, and zero hidden costs.
          </p>

          {/* Transparent Guarantees Matrix */}
          <div className="pricing-guarantees-grid">
            <div className="pricing-guarantee-card">
              <div className="guarantee-icon-wrap">
                <ShieldCheck size={18} />
              </div>
              <strong className="guarantee-title">Full IP Ownership</strong>
              <span className="guarantee-desc">100% repository handover upon milestone sign-off. Zero proprietary vendor lock-in.</span>
            </div>

            <div className="pricing-guarantee-card">
              <div className="guarantee-icon-wrap">
                <FileCheck size={18} />
              </div>
              <strong className="guarantee-title">Deterministic Milestones</strong>
              <span className="guarantee-desc">Every sprint is tied to measurable software deliverables and automated tests.</span>
            </div>

            <div className="pricing-guarantee-card">
              <div className="guarantee-icon-wrap">
                <Layers size={18} />
              </div>
              <strong className="guarantee-title">Senior Engineering</strong>
              <span className="guarantee-desc">Direct pair-programming and architectural review with senior specialists.</span>
            </div>

            <div className="pricing-guarantee-card">
              <div className="guarantee-icon-wrap">
                <GitPullRequest size={18} />
              </div>
              <strong className="guarantee-title">Verified CI/CD Handover</strong>
              <span className="guarantee-desc">Automated build and migration pipelines configured in your company repository.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

