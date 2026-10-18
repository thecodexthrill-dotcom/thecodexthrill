"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Code2,
  BrainCircuit,
  Cloud,
  Smartphone,
  ShieldCheck,
  ArrowUpRight,
  Layers3,
} from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

type ServiceDomain = "software" | "ai" | "cloud" | "mobile" | "enterprise";

interface DomainSpec {
  id: ServiceDomain;
  label: string;
  icon: typeof Code2;
  headline: string;
  description: string;
  deliverables: string[];
  telemetry: { label: string; val: string }[];
  targetAnchor: string;
}

const domainSpecs: Record<ServiceDomain, DomainSpec> = {
  software: {
    id: "software",
    label: "Web & SaaS Architecture",
    icon: Code2,
    headline: "High-Throughput Full-Stack Platforms",
    description: "Architected on Next.js App Router and React Server Components with sub-50ms TTFB edge caching, strict TypeScript type validation, and PostgreSQL tenant isolation.",
    deliverables: ["React Server Components", "Incremental Static Regeneration (ISR)", "Sub-50ms Global Edge TTFB", "Strict Zod Runtime Validation"],
    telemetry: [
      { label: "Architecture", val: "Next.js RSC" },
      { label: "Global Latency", val: "< 50ms TTFB" },
      { label: "Type Safety", val: "100% Strict" },
    ],
    targetAnchor: "#web-applications",
  },
  ai: {
    id: "ai",
    label: "AI & FastMCP Agents",
    icon: BrainCircuit,
    headline: "Autonomous Tool-Calling Intelligence",
    description: "Production AI systems integrated via Model Context Protocol (FastMCP), pgvector semantic search embeddings, and deterministic human-in-the-loop review gates.",
    deliverables: ["FastMCP Standard Tool Servers", "pgvector Semantic Embeddings", "Strict Citation & Hallucination Guardrails", "Human-in-the-Loop Review"],
    telemetry: [
      { label: "Protocol", val: "FastMCP / SSE" },
      { label: "Retrieval", val: "pgvector RAG" },
      { label: "Verification", val: "Deterministic" },
    ],
    targetAnchor: "#ai-solutions",
  },
  cloud: {
    id: "cloud",
    label: "Cloud & Edge Infrastructure",
    icon: Cloud,
    headline: "Mission-Critical Resilient Cloud Backends",
    description: "Automated GitHub Actions CI/CD rollout pipelines, zero-downtime declarative database migrations, and OpenTelemetry observability alerting.",
    deliverables: ["Automated GitHub Actions CI/CD", "Zero-Downtime Database Rollouts", "Edge Routing & Distributed Cache", "OpenTelemetry Observability"],
    telemetry: [
      { label: "Rollout", val: "Canary / Automated" },
      { label: "Availability", val: "99.99% Target" },
      { label: "Observability", val: "OTel Tracing" },
    ],
    targetAnchor: "#cloud-devops",
  },
  mobile: {
    id: "mobile",
    label: "Offline-First Mobile PWA",
    icon: Smartphone,
    headline: "Hardware-Optimized Cross-Platform PWAs",
    description: "Offline-capable Progressive Web Apps with persistent IndexedDB synchronization, background service worker interception, and native device touch ergonomics.",
    deliverables: ["Standalone Installed PWA", "Persistent IndexedDB Storage", "Service Worker Cache Invariants", "Safe-Area Device Inset Ergonomics"],
    telemetry: [
      { label: "Mode", val: "Offline-First" },
      { label: "Cache Policy", val: "Cryptographic" },
      { label: "Touch Targets", val: ">= 44px" },
    ],
    targetAnchor: "#mobile-products",
  },
  enterprise: {
    id: "enterprise",
    label: "Enterprise Zero-Trust Core",
    icon: ShieldCheck,
    headline: "Provable Compliance & Security Workspaces",
    description: "Database-enforced PostgreSQL Row-Level Security (RLS), AAL2 Multi-Factor Authentication (TOTP / WebAuthn), and tamper-evident operational audit telemetry.",
    deliverables: ["PostgreSQL Row-Level Security (RLS)", "AAL2 MFA Multi-Factor Auth", "Tamper-Evident Audit Logs", "Least-Privilege Security Roles"],
    telemetry: [
      { label: "Isolation", val: "Database RLS" },
      { label: "Auth Level", val: "AAL2 Enforced" },
      { label: "Audit Trail", val: "Immutable" },
    ],
    targetAnchor: "#enterprise-software",
  },
};

export function ServicesHero() {
  const [activeDomain, setActiveDomain] = useState<ServiceDomain>("software");
  const current = domainSpecs[activeDomain];

  return (
    <section aria-label="Engineering Capabilities Matrix" className="services-hero-wrap">
      <AmbientEngineeringBackground density="normal" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <div className="services-hero-header">
          <div className="hero-editorial-badge">
            <span className="badge-dot" />
            <span className="badge-text">Interactive Capability Matrix</span>
          </div>

          <h1 className="services-hero-title">
            <AnimatedText text="Engineering Capabilities Built for Scale." highlightWord="Scale." />
          </h1>

          <p className="services-hero-lead">
            We architect, build, and operate mission-critical software systems. Explore our core engineering disciplines and interactive technical specifications below.
          </p>
        </div>

        {/* Interactive Capability Matrix Console */}
        <div className="capability-matrix-window">
          {/* Domain Selector Pills */}
          <div className="matrix-tabs-strip" role="tablist" aria-label="Engineering Disciplines">
            {(Object.keys(domainSpecs) as ServiceDomain[]).map((key) => {
              const spec = domainSpecs[key];
              const Icon = spec.icon;
              const isActive = activeDomain === key;

              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`matrix-panel-${key}`}
                  onClick={() => setActiveDomain(key)}
                  className={`matrix-tab-btn ${isActive ? "tab-active" : ""}`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{spec.label}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Specification Stage */}
          <div
            id={`matrix-panel-${activeDomain}`}
            role="tabpanel"
            className="matrix-stage-grid"
          >
            {/* Left Stage: Architecture Details & Deliverables */}
            <div className="matrix-stage-info">
              <div className="matrix-domain-tag">
                <current.icon size={16} />
                <span>SPECIFICATION :: {current.id.toUpperCase()}</span>
              </div>

              <h2 className="matrix-stage-headline">{current.headline}</h2>
              <p className="matrix-stage-desc">{current.description}</p>

              <div className="matrix-deliverables-list">
                <span className="matrix-deliverables-title">ENGINEERED DELIVERABLES</span>
                <ul>
                  {current.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <span className="deliverable-bullet" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="matrix-action-row">
                <a href={current.targetAnchor} className="button button-gold button-small">
                  Inspect Capability Specs <ArrowDownShort />
                </a>
                <Link href="/contact" className="button button-secondary button-small">
                  Discuss Architecture <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            {/* Right Stage: Animated Interactive System Flow Schematic */}
            <div className="matrix-schematic-col">
              <div className="schematic-panel">
                <div className="schematic-header">
                  <div className="schematic-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <span className="schematic-title">pipeline.telemetry::{current.id}</span>
                </div>

                <div className="schematic-visual">
                  {/* Schematic Flow Node 1 */}
                  <div className="schematic-node node-active">
                    <div className="node-icon-wrap">
                      <Layers3 size={16} />
                    </div>
                    <div className="node-text">
                      <strong>Client Layer</strong>
                      <small>Next.js RSC / PWA</small>
                    </div>
                    <span className="node-status-badge">VALIDATED</span>
                  </div>

                  <div className="schematic-connector">
                    <span className="connector-line" />
                    <span className="connector-pulse" />
                  </div>

                  {/* Schematic Flow Node 2 */}
                  <div className="schematic-node node-highlight">
                    <div className="node-icon-wrap">
                      <current.icon size={16} />
                    </div>
                    <div className="node-text">
                      <strong>{current.label}</strong>
                      <small>{current.headline.slice(0, 24)}...</small>
                    </div>
                    <span className="node-status-badge status-gold">ACTIVE</span>
                  </div>

                  <div className="schematic-connector">
                    <span className="connector-line" />
                    <span className="connector-pulse" />
                  </div>

                  {/* Schematic Flow Node 3 */}
                  <div className="schematic-node">
                    <div className="node-icon-wrap">
                      <ShieldCheck size={16} />
                    </div>
                    <div className="node-text">
                      <strong>Data &amp; Security Layer</strong>
                      <small>Zero-Trust RLS / AAL2</small>
                    </div>
                    <span className="node-status-badge">ENFORCED</span>
                  </div>
                </div>

                {/* Telemetry Footer Readouts */}
                <div className="schematic-telemetry-strip">
                  {current.telemetry.map((t, idx) => (
                    <div key={idx} className="schematic-metric">
                      <span className="metric-label">{t.label}</span>
                      <strong className="metric-val">{t.val}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowDownShort() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}
