import { ShieldCheck, Cpu, CheckCircle2, Lock } from "lucide-react";

export function TrustPrinciplesStrip() {
  const principles = [
    {
      icon: ShieldCheck,
      title: "Zero-Trust Architecture",
      desc: "Strict Row-Level Security on every table with mandatory AAL2 MFA gates.",
      tag: "PostgreSQL RLS",
    },
    {
      icon: Cpu,
      title: "Sub-50ms Latency Budget",
      desc: "Edge-computed Next.js App Router with streaming and regional edge routing.",
      tag: "Global Edge",
    },
    {
      icon: CheckCircle2,
      title: "Deterministic Quality",
      desc: "Comprehensive automated test suites, strict TypeScript, and 0 linter debt.",
      tag: "CI/CD Gates",
    },
    {
      icon: Lock,
      title: "Enterprise IP Protection",
      desc: "Full intellectual property transfer, sovereign data isolation, and SOC-2 readiness.",
      tag: "Audited Security",
    },
  ];

  return (
    <section
      aria-label="Engineering Trust and Security Principles"
      className="trust-principles-strip"
    >
      <div className="container-shell">
        <div className="trust-principles-grid">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="trust-principle-card"
              >
                <div className="trust-principle-icon-wrap">
                  <Icon size={18} />
                </div>
                <div className="trust-principle-content">
                  <div className="trust-principle-header">
                    <strong className="trust-principle-title">
                      {item.title}
                    </strong>
                    <span className="trust-principle-tag">
                      {item.tag}
                    </span>
                  </div>
                  <p className="trust-principle-desc">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
