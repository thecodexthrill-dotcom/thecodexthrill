"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, Cpu, Code2, Sparkles, ChevronRight } from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

interface ServiceDetailHeroProps {
  title: string;
  description: string;
  slug: string;
  iconName?: string | null;
  featuresCount: number;
}

export function ServiceDetailHero({
  title,
  description,
  slug,
  featuresCount,
}: ServiceDetailHeroProps) {
  return (
    <section aria-label={`${title} Capability Overview`} className="services-hero-wrap" style={{ paddingBottom: "32px" }}>
      <AmbientEngineeringBackground density="sparse" />

      <div className="container-shell" style={{ position: "relative", zIndex: 1 }}>
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: "20px" }}>
          <ol
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              listStyle: "none",
              padding: 0,
              margin: 0,
              fontSize: "13px",
              color: "var(--muted)",
            }}
          >
            <li>
              <Link href="/" className="hover-gold" style={{ color: "var(--subtle)" }}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} style={{ opacity: 0.5 }} />
            </li>
            <li>
              <Link href="/services" className="hover-gold" style={{ color: "var(--subtle)" }}>
                Services
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} style={{ opacity: 0.5 }} />
            </li>
            <li aria-current="page" style={{ color: "var(--gold-ink)", fontWeight: 500 }}>
              {title}
            </li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="services-hero-header">
          <div className="hero-editorial-badge">
            <span className="badge-dot" />
            <span className="badge-text">Production Engineering Discipline</span>
          </div>

          <h1 className="services-hero-title">
            <AnimatedText text={`${title} with Purpose.`} highlightWord="Purpose." />
          </h1>

          <p className="services-hero-lead">{description}</p>
        </div>

        {/* Technical Attributes Grid Bar */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginTop: "32px",
            padding: "20px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            borderRadius: "16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "color-mix(in srgb, var(--gold) 12%, transparent)",
                color: "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Cpu size={18} />
            </div>
            <div>
              <span style={{ fontSize: "11px", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: ".06em", display: "block" }}>
                Delivery Standard
              </span>
              <strong style={{ fontSize: "13px", color: "var(--foreground)" }}>
                RSC / Edge / TypeScript
              </strong>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "color-mix(in srgb, var(--gold) 12%, transparent)",
                color: "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={18} />
            </div>
            <div>
              <span style={{ fontSize: "11px", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: ".06em", display: "block" }}>
                Security Posture
              </span>
              <strong style={{ fontSize: "13px", color: "var(--foreground)" }}>
                Zero-Trust RLS / AAL2
              </strong>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "color-mix(in srgb, var(--gold) 12%, transparent)",
                color: "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Code2 size={18} />
            </div>
            <div>
              <span style={{ fontSize: "11px", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: ".06em", display: "block" }}>
                IP &amp; Ownership
              </span>
              <strong style={{ fontSize: "13px", color: "var(--foreground)" }}>
                100% Client Transferred
              </strong>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "color-mix(in srgb, var(--gold) 12%, transparent)",
                color: "var(--gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Sparkles size={18} />
            </div>
            <div>
              <span style={{ fontSize: "11px", color: "var(--subtle)", textTransform: "uppercase", letterSpacing: ".06em", display: "block" }}>
                Core Deliverables
              </span>
              <strong style={{ fontSize: "13px", color: "var(--foreground)" }}>
                {featuresCount} Proven Milestones
              </strong>
            </div>
          </div>
        </div>

        {/* Action Row */}
        <div style={{ display: "flex", gap: "14px", marginTop: "24px", flexWrap: "wrap" }}>
          <Link
            href={`/contact?service=${encodeURIComponent(slug)}`}
            className="button button-gold button-small"
          >
            Enquire About {title} <ArrowRight size={14} />
          </Link>
          <Link href="/services" className="button button-secondary button-small">
            <ArrowLeft size={14} /> Back to All Capabilities
          </Link>
        </div>
      </div>
    </section>
  );
}
