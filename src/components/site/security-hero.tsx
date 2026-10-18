"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  UserCheck,
  FileCheck,
  ArrowRight,
  Fingerprint,
  Database,
} from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

type SecurityPillarKey = "rls" | "mfa" | "zero-trust" | "governance";

interface PillarDetail {
  id: SecurityPillarKey;
  label: string;
  icon: typeof ShieldCheck;
  headline: string;
  description: string;
  specs: string[];
  telemetry: { label: string; val: string }[];
}

const pillars: Record<SecurityPillarKey, PillarDetail> = {
  rls: {
    id: "rls",
    label: "Database RLS Isolation",
    icon: Database,
    headline: "Cryptographic Tenant Isolation at the Engine Level",
    description:
      "Every query is guarded at the PostgreSQL kernel level via Row-Level Security. Cross-tenant leakage is mathematically precluded regardless of application layer queries.",
    specs: [
      "PostgreSQL Row-Level Security on all tables",
      "SECURITY DEFINER functions with pinned search_path",
      "Anonymous and public role table grants permanently revoked",
      "Tenant organization boundary checks on every write",
    ],
    telemetry: [
      { label: "Isolation Boundary", val: "Kernel RLS" },
      { label: "Search Path", val: "Pinned Strict" },
      { label: "Cross-Tenant Leakage", val: "0% Theoretical" },
    ],
  },
  mfa: {
    id: "mfa",
    label: "AAL2 Multi-Factor Auth",
    icon: KeyRound,
    headline: "Mandatory Authenticator Assurance Level 2",
    description:
      "Privileged administrators and organization staff require TOTP multi-factor verification before accessing administrative mutation endpoints or executing sensitive tasks.",
    specs: [
      "AAL2 verification enforced for Super Admin and Org Admins",
      "Cryptographic TOTP algorithm (RFC 6238)",
      "Re-authentication step-up on critical state changes",
      "Secure httpOnly, SameSite=Lax authentication cookies",
    ],
    telemetry: [
      { label: "Assurance Level", val: "AAL2 Enforced" },
      { label: "TOTP Standard", val: "RFC 6238" },
      { label: "Cookie Policy", val: "httpOnly Strict" },
    ],
  },
  "zero-trust": {
    id: "zero-trust",
    label: "Zero-Trust Onboarding",
    icon: UserCheck,
    headline: "Strict Single-Use Cryptographic Invitations",
    description:
      "Public registration is permanently closed. User membership requires verified administrator invitations with single-use cryptographic tokens and automated anti-scanner protections.",
    specs: [
      "Zero open self-registration endpoints",
      "Single-use 1-hour expiration on invitation tokens",
      "Anti-scanner GET protection for security crawlers",
      "Atomic membership and role assignment RPCs",
    ],
    telemetry: [
      { label: "Public Signup", val: "Disabled" },
      { label: "Token Lifespan", val: "1-Hour Single Use" },
      { label: "Bot Mitigation", val: "Anti-Scanner GET" },
    ],
  },
  governance: {
    id: "governance",
    label: "Immutable Governance",
    icon: FileCheck,
    headline: "Single Super Admin Invariant & Audit Logging",
    description:
      "A formal mathematical invariant guarantees exactly one active Super Admin designation at any state. Every administrative mutation writes structured, immutable audit records.",
    specs: [
      "Single active Super Admin invariant preserved atomically",
      "Transfer protocol requires step-up MFA and serialization",
      "Immutable audit log records with actor, target, and payload",
      "Deterministic role allowlists enforced at SQL boundary",
    ],
    telemetry: [
      { label: "Super Admin Invariant", val: "Exactly 1 Active" },
      { label: "Audit Records", val: "Tamper-Evident" },
      { label: "Mutation Gate", val: "Serialized RPC" },
    ],
  },
};

export function SecurityHero() {
  const [activePillar, setActivePillar] = useState<SecurityPillarKey>("rls");
  const current = pillars[activePillar];
  const CurrentIcon = current.icon;

  return (
    <section aria-label="Security & Governance Architecture" className="services-hero-wrap">
      <AmbientEngineeringBackground density="sparse" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        <div className="services-hero-header">
          <div className="hero-editorial-badge">
            <Fingerprint className="badge-dot" style={{ width: 14, height: 14, color: "var(--gold)" }} />
            <span className="badge-text">Zero-Trust Cryptographic Architecture</span>
          </div>

          <h1 className="services-hero-title">
            <AnimatedText text="Engineered for Zero Trust at Every Layer." highlightWord="Zero Trust" />
          </h1>

          <p className="services-hero-lead">
            Security is not an afterthought or marketing claim; it is the mathematical foundation of our
            PostgreSQL schema, session lifecycles, and edge deployment infrastructure.
          </p>
        </div>

        {/* Security Posture Console */}
        <div className="capability-matrix-window">
          {/* Pillar Selector Strip */}
          <div className="matrix-tabs-strip" role="tablist" aria-label="Security Pillars">
            {(Object.keys(pillars) as SecurityPillarKey[]).map((key) => {
              const item = pillars[key];
              const Icon = item.icon;
              const isActive = activePillar === key;

              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`security-panel-${key}`}
                  onClick={() => setActivePillar(key)}
                  className={`matrix-tab-btn ${isActive ? "tab-active" : ""}`}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Pillar Display Grid */}
          <div
            id={`security-panel-${activePillar}`}
            role="tabpanel"
            className="matrix-stage-grid"
          >
            {/* Left Column: Deep Architecture Specifications */}
            <div className="matrix-stage-info">
              <div className="matrix-domain-tag">
                <CurrentIcon size={16} />
                <span>GOVERNANCE PROTOCOL :: {current.id.toUpperCase()}</span>
              </div>

              <h2 className="matrix-stage-headline">{current.headline}</h2>
              <p className="matrix-stage-desc">{current.description}</p>

              <div className="matrix-deliverables-list">
                <span className="matrix-deliverables-title">VERIFIED CONTROLS</span>
                <ul>
                  {current.specs.map((spec, idx) => (
                    <li key={idx}>
                      <span className="deliverable-bullet" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="matrix-action-row">
                <a href="#security-details" className="button button-gold button-small">
                  Read Technical Breakdown <ArrowRight size={14} />
                </a>
                <Link href="/contact" className="button button-secondary button-small">
                  Security Inquiries
                </Link>
              </div>
            </div>

            {/* Right Column: Interactive Cryptographic Schematic */}
            <div className="matrix-schematic-col">
              <div className="schematic-panel">
                <div className="schematic-header">
                  <div className="schematic-dots">
                    <span className="dot dot-red" />
                    <span className="dot dot-yellow" />
                    <span className="dot dot-green" />
                  </div>
                  <span className="schematic-title">sec.boundary::{current.id}</span>
                </div>

                <div className="schematic-visual">
                  {/* Schematic Node 1: Edge Barrier */}
                  <div className="schematic-node node-active">
                    <div className="node-icon-wrap">
                      <Lock size={16} />
                    </div>
                    <div className="node-text">
                      <strong>Edge Ingress</strong>
                      <small>TLS 1.3 / HSTS 2-Year</small>
                    </div>
                    <span className="node-status-badge">SECURED</span>
                  </div>

                  <div className="schematic-connector">
                    <span className="connector-line" />
                    <span className="connector-pulse" />
                  </div>

                  {/* Schematic Node 2: Selected Verification Engine */}
                  <div className="schematic-node node-highlight">
                    <div className="node-icon-wrap">
                      <CurrentIcon size={16} />
                    </div>
                    <div className="node-text">
                      <strong>{current.label}</strong>
                      <small>Deterministic Gate</small>
                    </div>
                    <span className="node-status-badge status-gold">ENFORCED</span>
                  </div>

                  <div className="schematic-connector">
                    <span className="connector-line" />
                    <span className="connector-pulse" />
                  </div>

                  {/* Schematic Node 3: PostgreSQL Database Core */}
                  <div className="schematic-node">
                    <div className="node-icon-wrap">
                      <ShieldCheck size={16} />
                    </div>
                    <div className="node-text">
                      <strong>PostgreSQL Core</strong>
                      <small>Row-Level Security Active</small>
                    </div>
                    <span className="node-status-badge">ISOLATED</span>
                  </div>
                </div>

                {/* Telemetry Matrix Readouts */}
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
