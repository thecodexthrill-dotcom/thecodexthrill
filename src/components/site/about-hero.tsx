"use client";

import { useState } from "react";
import { Terminal, ShieldCheck, FileCode, CheckCircle2 } from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

const stages = [
  {
    step: "01",
    title: "Domain Mapping",
    subtitle: "Clarity Before Code",
    desc: "We analyze database relationships, query bottlenecks, and domain models before writing an editor line.",
    icon: Terminal,
  },
  {
    step: "02",
    title: "Zero-Trust Security",
    subtitle: "Engine-Level Defense",
    desc: "PostgreSQL Row-Level Security, AAL2 Multi-Factor Authentication, and least-privilege service roles by default.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    title: "Strict Type Contracts",
    subtitle: "Zero Runtime Drift",
    desc: "Strict TypeScript and Zod runtime schema validation catch boundary errors at compile-time.",
    icon: FileCode,
  },
  {
    step: "04",
    title: "Deterministic Delivery",
    subtitle: "Unconditional Ownership",
    desc: "Automated regression CI/CD gates, clean commits, comprehensive documentation, and zero proprietary lock-in.",
    icon: CheckCircle2,
  },
];

export function AboutHero() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section aria-label="About TheCodexThrill Philosophy" className="about-hero-wrap">
      <AmbientEngineeringBackground density="sparse" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <div className="about-hero-header">
          <div className="hero-editorial-badge">
            <span className="badge-dot" />
            <span className="badge-text">Engineering Philosophy &amp; Discipline</span>
          </div>

          <h1 className="about-hero-title">
            <AnimatedText text="Disciplined Software Engineering." highlightWord="Disciplined" />
          </h1>

          <p className="about-hero-lead">
            TheCodexThrill was founded on a straightforward engineering premise: software should be architecturally sound, mathematically verifiable, cryptographically secure, and built to endure.
          </p>
        </div>

        {/* 4-Stage Architectural Philosophy Flow */}
        <div className="about-process-window">
          <div className="about-process-header">
            <span className="about-process-label">CORE ENGINEERING LIFECYCLE</span>
            <span className="about-process-status">SELECT STAGE TO INSPECT PRINCIPLE</span>
          </div>

          <div className="about-process-stages-grid">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = activeStep === idx;

              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`about-stage-card ${isActive ? "stage-active" : ""}`}
                >
                  <div className="stage-card-top">
                    <span className="stage-num">{stage.step}</span>
                    <Icon size={16} className="stage-icon" />
                  </div>
                  <strong className="stage-title">{stage.title}</strong>
                  <span className="stage-sub">{stage.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* Active Principle Drilldown */}
          <div className="about-stage-detail-panel">
            <div className="detail-tag-strip">
              <span className="detail-step-badge">STAGE {stages[activeStep].step}</span>
              <span className="detail-title">{stages[activeStep].title} — {stages[activeStep].subtitle}</span>
            </div>
            <p className="detail-desc">{stages[activeStep].desc}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
