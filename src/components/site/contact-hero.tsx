"use client";

import { ShieldCheck, Clock, Users } from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

export function ContactHero() {
  return (
    <section aria-label="Project Briefing & Contact" className="contact-hero-wrap">
      <AmbientEngineeringBackground density="sparse" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <div className="contact-hero-content">
          <div className="hero-editorial-badge">
            <span className="badge-dot" />
            <span className="badge-text">Direct Engineering Engagement</span>
          </div>

          <h1 className="contact-hero-title">
            <AnimatedText text="Start Your Engineering Briefing." highlightWord="Briefing." />
          </h1>

          <p className="contact-hero-lead">
            Every breakthrough digital product begins with a technical conversation. Tell us about your architecture requirements, scale targets, or mission-critical challenge.
          </p>

          {/* Senior Review Commitments */}
          <div className="contact-commitments-grid">
            <div className="contact-commitment-card">
              <div className="commitment-icon-wrap">
                <Users size={16} />
              </div>
              <div>
                <strong>Direct Senior Review</strong>
                <span>Your briefing is evaluated directly by Principal Architects, never generic sales reps.</span>
              </div>
            </div>

            <div className="contact-commitment-card">
              <div className="commitment-icon-wrap">
                <Clock size={16} />
              </div>
              <div>
                <strong>24-Hour Technical Turnaround</strong>
                <span>We review your requirements and respond with architectural scope within 1 business day.</span>
              </div>
            </div>

            <div className="contact-commitment-card">
              <div className="commitment-icon-wrap">
                <ShieldCheck size={16} />
              </div>
              <div>
                <strong>Strict Confidentiality</strong>
                <span>Mutual NDA and enterprise IP protection agreements are available immediately.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
