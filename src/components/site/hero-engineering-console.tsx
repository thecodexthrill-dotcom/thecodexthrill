"use client";

import { useState } from "react";
import { Cloud, BrainCircuit, Workflow, Box } from "lucide-react";
import { InteractiveEngineeringScene } from "@/components/site/interactive-engineering-scene";

type ConsoleTab = "cloud" | "ai" | "enterprise" | "3d-core";

export function HeroEngineeringConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("cloud");

  return (
    <div
      aria-label="TheCodexThrill Engineering Architecture Console"
      className="hero-console-window"
    >
      {/* Console Top Window Header */}
      <div className="console-window-header">
        <div className="console-header-left">
          <span className="console-dot console-dot-red" />
          <span className="console-dot console-dot-yellow" />
          <span className="console-dot console-dot-green" />
          <span className="console-window-title">codex.engine::arch-v3</span>
        </div>

        <div className="console-header-right" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button
            type="button"
            onClick={() => setActiveTab(activeTab === "3d-core" ? "cloud" : "3d-core")}
            className="console-badge console-badge-gold"
            style={{
              cursor: "pointer",
              padding: "2px 8px",
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              fontSize: "10px",
              background: activeTab === "3d-core" ? "var(--gold)" : undefined,
              color: activeTab === "3d-core" ? "#0a0a0a" : undefined,
            }}
            title="Toggle Interactive 3D WebGL Model"
          >
            <Box size={11} />
            <span>{activeTab === "3d-core" ? "View Specs" : "3D Core"}</span>
          </button>
          <span className="console-status-pulse" />
          <span className="console-status-text">ACTIVE · 18MS EDGE</span>
        </div>
      </div>

      {/* Architecture Domain Selection Tabs */}
      <div
        role="tablist"
        aria-label="Architecture Capabilities"
        className="console-tab-list"
      >
        <button
          type="button"
          role="tab"
          id="tab-cloud"
          aria-selected={activeTab === "cloud"}
          aria-controls="panel-cloud"
          onClick={() => setActiveTab("cloud")}
          className={`console-tab-btn ${activeTab === "cloud" ? "tab-active" : ""}`}
        >
          <Cloud size={14} aria-hidden="true" />
          <span>Cloud &amp; Edge</span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-ai"
          aria-selected={activeTab === "ai"}
          aria-controls="panel-ai"
          onClick={() => setActiveTab("ai")}
          className={`console-tab-btn ${activeTab === "ai" ? "tab-active" : ""}`}
        >
          <BrainCircuit size={14} aria-hidden="true" />
          <span>AI Systems</span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-enterprise"
          aria-selected={activeTab === "enterprise"}
          aria-controls="panel-enterprise"
          onClick={() => setActiveTab("enterprise")}
          className={`console-tab-btn ${activeTab === "enterprise" ? "tab-active" : ""}`}
        >
          <Workflow size={14} aria-hidden="true" />
          <span>Enterprise Core</span>
        </button>

        <button
          type="button"
          role="tab"
          id="tab-3d-core"
          aria-selected={activeTab === "3d-core"}
          aria-controls="panel-3d-core"
          onClick={() => setActiveTab("3d-core")}
          className={`console-tab-btn ${activeTab === "3d-core" ? "tab-active" : ""}`}
        >
          <Box size={14} aria-hidden="true" />
          <span>3D Architecture</span>
        </button>
      </div>

      {/* Tab Panel Content */}
      <div className="console-panel-body">
        {activeTab === "cloud" && (
          <div
            id="panel-cloud"
            role="tabpanel"
            aria-labelledby="tab-cloud"
            className="console-specs-stack"
          >
            {/* Spec 1 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">01.</span>
                  <strong className="console-spec-title">
                    Edge Rendering &amp; React Server Components
                  </strong>
                </div>
                <p className="console-spec-desc">
                  Streaming SSR, incremental static regeneration (ISR), and global CDN distribution.
                </p>
              </div>
              <span className="console-badge console-badge-green">
                &lt; 50ms TTFB
              </span>
            </div>

            {/* Spec 2 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">02.</span>
                  <strong className="console-spec-title">
                    Zero-Trust Database Row-Level Security (RLS)
                  </strong>
                </div>
                <p className="console-spec-desc">
                  Strict multi-tenant cryptographic isolation with mandatory AAL2 MFA gates.
                </p>
              </div>
              <span className="console-badge console-badge-gold">
                Zero-Leakage
              </span>
            </div>

            {/* Spec 3 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">03.</span>
                  <strong className="console-spec-title">
                    Atomic PostgreSQL Transactions &amp; Migrations
                  </strong>
                </div>
                <p className="console-spec-desc">
                  Reversible declarative database migrations with immutable operational audit logs.
                </p>
              </div>
              <span className="console-badge console-badge-blue">
                ACID Guarantee
              </span>
            </div>
          </div>
        )}

        {activeTab === "ai" && (
          <div
            id="panel-ai"
            role="tabpanel"
            aria-labelledby="tab-ai"
            className="console-specs-stack"
          >
            {/* AI Spec 1 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">01.</span>
                  <strong className="console-spec-title">
                    Multi-Model Router &amp; Inference Gateway
                  </strong>
                </div>
                <p className="console-spec-desc">
                  Dynamically dispatches requests between fast flash models and extended reasoning engines.
                </p>
              </div>
              <span className="console-badge console-badge-green">
                Streaming SSE
              </span>
            </div>

            {/* AI Spec 2 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">02.</span>
                  <strong className="console-spec-title">
                    Deterministic Vector Retrieval (pgvector)
                  </strong>
                </div>
                <p className="console-spec-desc">
                  Native cosine-similarity indexing with citation traceability and hallucination guardrails.
                </p>
              </div>
              <span className="console-badge console-badge-gold">
                100% Traceable
              </span>
            </div>

            {/* AI Spec 3 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">03.</span>
                  <strong className="console-spec-title">
                    Human-in-the-Loop Review &amp; MCP Tool Orchestration
                  </strong>
                </div>
                <p className="console-spec-desc">
                  FastMCP server architecture with strict parameter validation and review checkpoints.
                </p>
              </div>
              <span className="console-badge console-badge-blue">
                MCP Native
              </span>
            </div>
          </div>
        )}

        {activeTab === "enterprise" && (
          <div
            id="panel-enterprise"
            role="tabpanel"
            aria-labelledby="tab-enterprise"
            className="console-specs-stack"
          >
            {/* Enterprise Spec 1 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">01.</span>
                  <strong className="console-spec-title">
                    High-Concurrency Workflow Scheduling
                  </strong>
                </div>
                <p className="console-spec-desc">
                  Decoupled asynchronous jobs, background worker queues, and event dispatchers.
                </p>
              </div>
              <span className="console-badge console-badge-green">
                99.99% SLA
              </span>
            </div>

            {/* Enterprise Spec 2 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">02.</span>
                  <strong className="console-spec-title">
                    Strict TypeScript &amp; Contract Validation
                  </strong>
                </div>
                <p className="console-spec-desc">
                  End-to-end typed schemas with Zod runtime validation and 0 linter violations.
                </p>
              </div>
              <span className="console-badge console-badge-gold">
                Zero-Type-Drift
              </span>
            </div>

            {/* Enterprise Spec 3 */}
            <div className="console-spec-card">
              <div className="console-spec-content">
                <div className="console-spec-title-row">
                  <span className="console-spec-index">03.</span>
                  <strong className="console-spec-title">
                    Automated Multi-Stage CI/CD Quality Gates
                  </strong>
                </div>
                <p className="console-spec-desc">
                  Regression test matrix across unit, contract, E2E, and production build checks.
                </p>
              </div>
              <span className="console-badge console-badge-blue">
                63+ Suites
              </span>
            </div>
          </div>
        )}

        {/* 3D Core Tab Panel */}
        {activeTab === "3d-core" && (
          <div
            id="panel-3d-core"
            role="tabpanel"
            aria-labelledby="tab-3d-core"
            className="console-specs-stack"
            style={{ height: "280px", minHeight: "280px", padding: 0 }}
          >
            <InteractiveEngineeringScene />
          </div>
        )}

        {/* Live Telemetry Footer Bar */}
        <div className="console-telemetry-bar">
          <div className="console-telemetry-col">
            <span className="console-telemetry-label">Performance Budget</span>
            <strong className="console-telemetry-val val-green">
              Sub-50ms TTFB
            </strong>
          </div>

          <div className="console-telemetry-col">
            <span className="console-telemetry-label">Security Posture</span>
            <strong className="console-telemetry-val val-gold">
              Zero-Trust RLS
            </strong>
          </div>

          <div className="console-telemetry-col">
            <span className="console-telemetry-label">Type Safety</span>
            <strong className="console-telemetry-val val-green">
              100% Strict
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}
