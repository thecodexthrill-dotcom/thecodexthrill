"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Bookmark, ShieldCheck, ChevronRight } from "lucide-react";
import { AmbientEngineeringBackground } from "@/components/motion/ambient-engineering-background";
import { AnimatedText } from "@/components/motion/animated-text";

interface ArticleHeroProps {
  title: string;
  category: string;
  excerpt: string;
  readingTime: string;
  publishedAt?: string;
  author?: string;
}

export function ArticleHero({
  title,
  category,
  excerpt,
  readingTime,
  publishedAt,
  author = "TheCodexThrill Engineering Pod",
}: ArticleHeroProps) {
  return (
    <header aria-label="Article Header" className="services-hero-wrap" style={{ paddingBottom: "36px" }}>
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
              <Link href="/blog" className="hover-gold" style={{ color: "var(--subtle)" }}>
                Insights
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} style={{ opacity: 0.5 }} />
            </li>
            <li aria-current="page" style={{ color: "var(--gold-ink)", fontWeight: 500 }}>
              {category}
            </li>
          </ol>
        </nav>

        {/* Category & Telemetry Eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", marginBottom: "16px" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 10px",
              borderRadius: "9999px",
              background: "color-mix(in srgb, var(--gold) 12%, transparent)",
              border: "1px solid color-mix(in srgb, var(--gold) 35%, transparent)",
              color: "var(--gold-ink)",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: ".05em",
              textTransform: "uppercase",
            }}
          >
            <Bookmark size={11} /> {category}
          </span>

          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              color: "var(--subtle)",
              fontSize: "12px",
            }}
          >
            <Clock size={13} /> {readingTime}
          </span>

          {publishedAt && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                color: "var(--subtle)",
                fontSize: "12px",
              }}
            >
              <Calendar size={13} /> {publishedAt.slice(0, 10)}
            </span>
          )}
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "clamp(2rem, 4.5vw, 3.4rem)",
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "-0.025em",
            color: "var(--foreground)",
            maxWidth: "960px",
            marginBottom: "20px",
          }}
        >
          <AnimatedText text={title} />
        </h1>

        {/* Excerpt / Lead */}
        <p
          style={{
            fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)",
            lineHeight: 1.65,
            color: "var(--muted)",
            maxWidth: "800px",
            marginBottom: "32px",
          }}
        >
          {excerpt}
        </p>

        {/* Engineering Byline & Assurance Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            padding: "14px 20px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            borderRadius: "14px",
            maxWidth: "960px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "50%",
                background: "color-mix(in srgb, var(--gold) 15%, transparent)",
                border: "1px solid var(--gold-soft)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--gold)",
                fontWeight: 700,
                fontSize: "12px",
              }}
            >
              TCT
            </span>
            <div>
              <strong style={{ display: "block", fontSize: "13px", color: "var(--foreground)" }}>
                {author}
              </strong>
              <small style={{ color: "var(--subtle)", fontSize: "11px" }}>
                Architecture &amp; Systems Practice · Peer-Reviewed Research
              </small>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                fontSize: "11px",
                color: "var(--gold-ink)",
                fontWeight: 500,
              }}
            >
              <ShieldCheck size={14} /> Production-Verified Standard
            </span>
            <Link href="/blog" className="text-link" style={{ fontSize: "12px" }}>
              <ArrowLeft size={13} /> Back to all insights
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
