"use client";

import { ShieldCheck, Cpu, Code2, Sparkles, Terminal } from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

const topicTags = [
  { label: "Systems Architecture", icon: Code2 },
  { label: "Zero-Trust Security", icon: ShieldCheck },
  { label: "Next.js 16 RSC & Edge", icon: Cpu },
  { label: "FastMCP & AI Agents", icon: Sparkles },
  { label: "Database Isolation", icon: Terminal },
];

export function BlogHero() {
  return (
    <section aria-label="Technical Insights & Knowledge Library" className="blog-hero-wrap">
      <AmbientEngineeringBackground density="sparse" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <div className="blog-hero-content">
          <div className="hero-editorial-badge">
            <span className="badge-dot" />
            <span className="badge-text">Technical Knowledge Library</span>
          </div>

          <h1 className="blog-hero-title">
            <AnimatedText text="Architecture, Systems & Craft." highlightWord="Architecture" />
          </h1>

          <p className="blog-hero-lead">
            In-depth perspectives from the field: distributed system design, PostgreSQL tenant isolation, FastMCP autonomous agents, and building digital software that withstands scale.
          </p>

          {/* Interactive Discipline Chips */}
          <div className="blog-topic-chips" role="list" aria-label="Research Topics">
            {topicTags.map((topic, idx) => {
              const Icon = topic.icon;
              return (
                <div key={idx} className="blog-topic-pill" role="listitem">
                  <Icon size={13} className="pill-icon" />
                  <span>{topic.label}</span>
                </div>
              );
            })}
          </div>

          {/* Editorial Telemetry Bar */}
          <div className="blog-telemetry-banner">
            <div className="blog-telemetry-item">
              <span className="dot-live" />
              <span>PEER-REVIEWED ENGINEERING INSIGHTS</span>
            </div>
            <div className="blog-telemetry-item">
              <span>ZERO VENDOR SPONSORSHIPS</span>
            </div>
            <div className="blog-telemetry-item">
              <span>PRACTICAL ARCHITECTURAL DISPATCHES</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

