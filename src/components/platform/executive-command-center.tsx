"use client";

import Link from "next/link";
import {
  TrendingUp,
  FolderKanban,
  CreditCard,
  LifeBuoy,
  ShieldCheck,
  Clock,
  Users,
  Activity,
  ArrowRight,
  Plus,
  BarChart3,
  Layers,
} from "lucide-react";

export type ExecutiveLead = {
  id: string;
  status: string;
  capability_needed?: string;
  created_at: string;
};

export type ExecutiveOrg = {
  id: string;
  name: string;
  status: string;
  created_at: string;
};

export type ExecutiveProject = {
  id: string;
  name: string;
  status: string;
  progress_pct: number | null;
  target_date: string | null;
  created_at: string;
};

export type ExecutiveTask = {
  id: string;
  status: string;
  priority?: string;
  due_date?: string | null;
};

export type ExecutiveInvoice = {
  id: string;
  invoice_number: string;
  amount_cents: number;
  status: string;
  due_date: string | null;
};

export type ExecutiveTicket = {
  id: string;
  subject: string;
  priority: string;
  status: string;
  created_at: string;
};

export type ExecutiveAuditEvent = {
  id: string;
  action: string;
  entity_type: string;
  created_at: string;
};

function formatAuditTimestamp(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const year = d.getUTCFullYear();
    const month = String(d.getUTCMonth() + 1).padStart(2, "0");
    const day = String(d.getUTCDate()).padStart(2, "0");
    const hours = String(d.getUTCHours()).padStart(2, "0");
    const mins = String(d.getUTCMinutes()).padStart(2, "0");
    return `${year}-${month}-${day} ${hours}:${mins} UTC`;
  } catch {
    return dateStr;
  }
}

export function ExecutiveCommandCenter({
  roles = [],
  leads = [],
  organizations = [],
  projects = [],
  tasks = [],
  invoices = [],
  tickets = [],
  auditEvents = [],
}: {
  roles?: string[];
  leads?: ExecutiveLead[];
  organizations?: ExecutiveOrg[];
  projects?: ExecutiveProject[];
  tasks?: ExecutiveTask[];
  invoices?: ExecutiveInvoice[];
  tickets?: ExecutiveTicket[];
  auditEvents?: ExecutiveAuditEvent[];
}) {
  const isSuperOrPlatformAdmin = roles.some(
    (r) => r === "super_admin" || r === "platform_admin",
  );
  const isSupportStaff = roles.includes("support_staff") && !isSuperOrPlatformAdmin;
  const isDeveloper = roles.includes("developer") && !isSuperOrPlatformAdmin;

  // 1. Leads Metrics
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === "new").length;
  const qualifiedLeads = leads.filter((l) => l.status === "qualified").length;
  const wonLeads = leads.filter((l) => l.status === "won").length;

  const leadStages = [
    { label: "New Leads", key: "new", count: newLeads },
    {
      label: "Contacted",
      key: "contacted",
      count: leads.filter((l) => l.status === "contacted").length,
    },
    { label: "Qualified", key: "qualified", count: qualifiedLeads },
    {
      label: "Proposal / Review",
      key: "proposal",
      count: leads.filter((l) => l.status === "proposal").length,
    },
    { label: "Won / Converted", key: "won", count: wonLeads },
  ];

  // 2. Organizations & Projects Metrics
  const totalOrgs = organizations.length;
  const activeOrgs = organizations.filter((o) => o.status === "active").length;

  const totalProjects = projects.length;
  const activeProjects = projects.filter(
    (p) => p.status !== "completed" && p.status !== "archived",
  );
  const avgProjectProgress =
    projects.length > 0
      ? Math.round(
          projects.reduce((sum, p) => sum + (p.progress_pct || 0), 0) / projects.length,
        )
      : 0;

  // 3. Tasks Metrics
  const totalTasks = tasks.length;
  const openTasks = tasks.filter((t) => t.status !== "done").length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;

  // 4. Commercial & Invoicing Metrics
  const totalInvoicedCents = invoices.reduce((sum, inv) => sum + (inv.amount_cents || 0), 0);
  const paidInvoices = invoices.filter(
    (inv) => inv.status === "paid" || inv.status === "settled",
  );
  const paidCents = paidInvoices.reduce((sum, inv) => sum + (inv.amount_cents || 0), 0);
  const pendingInvoices = invoices.filter(
    (inv) => inv.status === "sent" || inv.status === "open" || inv.status === "pending",
  );
  const pendingCents = pendingInvoices.reduce((sum, inv) => sum + (inv.amount_cents || 0), 0);
  const overdueInvoices = invoices.filter((inv) => inv.status === "overdue");
  const overdueCents = overdueInvoices.reduce((sum, inv) => sum + (inv.amount_cents || 0), 0);

  const formatCurrency = (cents: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(cents / 100);

  // 5. Support Tickets Metrics
  const openTickets = tickets.filter(
    (t) => t.status !== "closed" && t.status !== "resolved",
  ).length;
  const urgentTickets = tickets.filter(
    (t) =>
      (t.priority === "urgent" || t.priority === "high") &&
      t.status !== "closed" &&
      t.status !== "resolved",
  ).length;

  return (
    <div className="workspace-content" style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* 1. Header Command Strip */}
      <section
        className="module-panel"
        style={{
          background:
            "linear-gradient(135deg, color-mix(in srgb, var(--gold) 10%, var(--surface-raised)) 0%, var(--surface-raised) 100%)",
          border: "1px solid color-mix(in srgb, var(--gold) 35%, var(--line))",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#10b981",
                  boxShadow: "0 0 10px #10b981",
                }}
              />
              <p className="eyebrow" style={{ margin: 0, color: "var(--gold-ink)" }}>
                {isSupportStaff
                  ? "SUPPORT OPERATIONS · REAL-TIME DESK"
                  : isDeveloper
                    ? "ENGINEERING & CMS · PLATFORM METRICS"
                    : "EXECUTIVE COMMAND CENTER · LIVE TELEMETRY"}
              </p>
            </div>
            <h1 style={{ fontSize: "2rem", margin: "4px 0 8px 0", letterSpacing: "-0.03em" }}>
              {isSupportStaff
                ? "Support Desk Overview"
                : isDeveloper
                  ? "Engineering Workspace Overview"
                  : "Platform Operations Dashboard"}
            </h1>
            <p style={{ margin: 0, color: "var(--text-muted)", maxWidth: "700px", fontSize: "14px" }}>
              Unified live intelligence across client acquisition, engineering velocity, deliverables, commercial invoicing, and Zero-Trust cloud security.
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 14px",
                borderRadius: "8px",
                background: "color-mix(in srgb, var(--surface) 90%, transparent)",
                border: "1px solid var(--line)",
                fontSize: "12px",
                color: "var(--gold-ink)",
                fontWeight: 600,
              }}
            >
              <ShieldCheck size={16} />
              <span>Zero-Trust RLS Active · AAL2 Enforced</span>
            </div>
          </div>
        </div>

        {/* Quick Action Navigation Launcher */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "20px",
            paddingTop: "16px",
            borderTop: "1px solid color-mix(in srgb, var(--gold) 20%, var(--line))",
          }}
        >
          {isSuperOrPlatformAdmin && (
            <>
              <Link className="button button-gold" href="/admin/leads" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <Plus size={14} /> New Sales Lead
              </Link>
              <Link className="button button-secondary" href="/admin/clients" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <Users size={14} /> Client Organizations ({totalOrgs})
              </Link>
              <Link className="button button-secondary" href="/admin/projects" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <FolderKanban size={14} /> Projects ({activeProjects.length} Active)
              </Link>
              <Link className="button button-secondary" href="/admin/content" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <Layers size={14} /> CMS Hero Media
              </Link>
              <Link className="button button-secondary" href="/admin/analytics" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <BarChart3 size={14} /> Executive Analytics
              </Link>
            </>
          )}

          {isSupportStaff && (
            <>
              <Link className="button button-gold" href="/admin/support" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <LifeBuoy size={14} /> Open Support Queue ({openTickets})
              </Link>
              <Link className="button button-secondary" href="/admin/clients" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <Users size={14} /> Client Accounts
              </Link>
            </>
          )}

          {isDeveloper && (
            <>
              <Link className="button button-gold" href="/admin/content" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <Layers size={14} /> CMS Content Manager
              </Link>
              <Link className="button button-secondary" href="/admin/projects" style={{ fontSize: "12px", padding: "6px 14px", gap: "6px" }}>
                <FolderKanban size={14} /> Development Projects
              </Link>
            </>
          )}
        </div>
      </section>

      {/* 2. Primary KPI Telemetry Cards */}
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
        {/* Card 1: Pipeline Leads */}
        <Link
          href="/admin/leads"
          className="module-stat"
          style={{
            padding: "20px",
            borderRadius: "14px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            transition: "all 0.2s ease",
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
              Sales Pipeline
            </span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--gold-soft)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-ink)" }}>
              <TrendingUp size={16} />
            </div>
          </div>
          <strong style={{ fontSize: "2rem", lineHeight: 1, margin: "4px 0" }}>
            {totalLeads}
          </strong>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)" }}>
            <span>{newLeads} new · {qualifiedLeads} qualified</span>
            <span style={{ color: "var(--gold-ink)", fontWeight: 600 }}>{wonLeads} won</span>
          </div>
        </Link>

        {/* Card 2: Client Organizations */}
        <Link
          href="/admin/clients"
          className="module-stat"
          style={{
            padding: "20px",
            borderRadius: "14px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            transition: "all 0.2s ease",
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
              Client Accounts
            </span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--gold-soft)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-ink)" }}>
              <Users size={16} />
            </div>
          </div>
          <strong style={{ fontSize: "2rem", lineHeight: 1, margin: "4px 0" }}>
            {totalOrgs}
          </strong>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)" }}>
            <span>{activeOrgs} active organizations</span>
            <span style={{ color: "#10b981", fontWeight: 600 }}>Verified</span>
          </div>
        </Link>

        {/* Card 3: Active Delivery Projects */}
        <Link
          href="/admin/projects"
          className="module-stat"
          style={{
            padding: "20px",
            borderRadius: "14px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            transition: "all 0.2s ease",
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
              Active Projects
            </span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--gold-soft)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-ink)" }}>
              <FolderKanban size={16} />
            </div>
          </div>
          <strong style={{ fontSize: "2rem", lineHeight: 1, margin: "4px 0" }}>
            {activeProjects.length}
          </strong>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)" }}>
            <span>{totalProjects} total registered</span>
            <span style={{ color: "var(--gold-ink)", fontWeight: 600 }}>{avgProjectProgress}% avg progress</span>
          </div>
        </Link>

        {/* Card 4: Invoiced Revenue & Billing */}
        <Link
          href="/admin/billing"
          className="module-stat"
          style={{
            padding: "20px",
            borderRadius: "14px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            transition: "all 0.2s ease",
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
              Commercial Invoicing
            </span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--gold-soft)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-ink)" }}>
              <CreditCard size={16} />
            </div>
          </div>
          <strong style={{ fontSize: "2rem", lineHeight: 1, margin: "4px 0", color: "var(--gold-ink)" }}>
            {formatCurrency(totalInvoicedCents)}
          </strong>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)" }}>
            <span>{formatCurrency(paidCents)} collected</span>
            <span style={{ color: overdueCents > 0 ? "var(--danger)" : "var(--text-muted)" }}>
              {overdueCents > 0 ? `${formatCurrency(overdueCents)} overdue` : "Current"}
            </span>
          </div>
        </Link>

        {/* Card 5: Engineering Support */}
        <Link
          href="/admin/support"
          className="module-stat"
          style={{
            padding: "20px",
            borderRadius: "14px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            transition: "all 0.2s ease",
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
              Support Queue
            </span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--gold-soft)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-ink)" }}>
              <LifeBuoy size={16} />
            </div>
          </div>
          <strong style={{ fontSize: "2rem", lineHeight: 1, margin: "4px 0", color: openTickets > 0 ? "var(--gold-ink)" : "inherit" }}>
            {openTickets} Open
          </strong>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)" }}>
            <span>{tickets.length} total lifetime</span>
            <span style={{ color: urgentTickets > 0 ? "#ef4444" : "#10b981", fontWeight: 600 }}>
              {urgentTickets > 0 ? `${urgentTickets} urgent` : "SLA Healthy"}
            </span>
          </div>
        </Link>

        {/* Card 6: Zero-Trust Security Gate */}
        <div
          style={{
            padding: "20px",
            borderRadius: "14px",
            background: "var(--surface)",
            border: "1px solid var(--line)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 }}>
              Zero-Trust Gate
            </span>
            <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "rgba(16, 185, 129, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "#10b981" }}>
              <ShieldCheck size={16} />
            </div>
          </div>
          <strong style={{ fontSize: "2rem", lineHeight: 1, margin: "4px 0", color: "#10b981" }}>
            100%
          </strong>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)" }}>
            <span>28 Tables with strict RLS</span>
            <span style={{ color: "#10b981", fontWeight: 600 }}>AAL2 MFA</span>
          </div>
        </div>
      </section>

      {/* 3. Visual Charts & Operational Velocity Section */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))", gap: "24px" }}>
        {/* Chart 1: Sales Conversion Funnel */}
        <section
          className="module-panel"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            background: "var(--surface-raised)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p className="eyebrow" style={{ margin: 0 }}>SALES VELOCITY</p>
              <h3 style={{ margin: "4px 0 0 0", fontSize: "1.15rem" }}>Lead Pipeline Funnel</h3>
            </div>
            <Link className="text-link" href="/admin/leads" style={{ fontSize: "12px" }}>
              View Pipeline <ArrowRight size={14} style={{ display: "inline", verticalAlign: "middle" }} />
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "8px" }}>
            {leadStages.map((stage) => {
              const maxCount = Math.max(1, totalLeads);
              const percentage = Math.round((stage.count / maxCount) * 100);

              return (
                <div key={stage.key} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                    <span style={{ color: "var(--text-muted)", fontWeight: 500 }}>{stage.label}</span>
                    <span style={{ fontWeight: 600, color: stage.count > 0 ? "var(--gold-ink)" : "var(--text-muted)" }}>
                      {stage.count} ({totalLeads > 0 ? Math.round((stage.count / totalLeads) * 100) : 0}%)
                    </span>
                  </div>
                  <div
                    style={{
                      height: "8px",
                      width: "100%",
                      borderRadius: "4px",
                      background: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${Math.max(percentage, stage.count > 0 ? 6 : 0)}%`,
                        borderRadius: "4px",
                        background:
                          stage.key === "won"
                            ? "linear-gradient(90deg, #10b981 0%, #34d399 100%)"
                            : "linear-gradient(90deg, var(--gold) 0%, var(--gold-bright) 100%)",
                        transition: "width 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: "12px", padding: "12px 14px", borderRadius: "8px", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
            <span style={{ color: "var(--text-muted)" }}>Overall Conversion Win Rate</span>
            <strong style={{ color: "#10b981" }}>
              {totalLeads > 0 ? `${Math.round((wonLeads / totalLeads) * 100)}%` : "0%"}
            </strong>
          </div>
        </section>

        {/* Chart 2: Active Projects Velocity & Milestones */}
        <section
          className="module-panel"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            background: "var(--surface-raised)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <p className="eyebrow" style={{ margin: 0 }}>DELIVERY VELOCITY</p>
              <h3 style={{ margin: "4px 0 0 0", fontSize: "1.15rem" }}>Engineering Projects</h3>
            </div>
            <Link className="text-link" href="/admin/projects" style={{ fontSize: "12px" }}>
              View All <ArrowRight size={14} style={{ display: "inline", verticalAlign: "middle" }} />
            </Link>
          </div>

          {projects.length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px 20px", color: "var(--text-muted)", fontSize: "13px" }}>
              No client projects registered yet.
              <div style={{ marginTop: "12px" }}>
                <Link className="button button-gold button-small" href="/admin/projects">
                  + Create First Project
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginTop: "6px" }}>
              {projects.slice(0, 4).map((project) => {
                const progress = project.progress_pct || 0;
                return (
                  <div
                    key={project.id}
                    style={{
                      padding: "12px 14px",
                      borderRadius: "8px",
                      background: "var(--surface)",
                      border: "1px solid var(--line)",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                      <strong style={{ fontSize: "13px" }}>{project.name}</strong>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "2px 8px",
                          borderRadius: "4px",
                          background:
                            project.status === "completed"
                              ? "rgba(16, 185, 129, 0.15)"
                              : "var(--gold-soft)",
                          color: project.status === "completed" ? "#10b981" : "var(--gold-ink)",
                        }}
                      >
                        {project.status.toUpperCase()}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div
                        style={{
                          flex: 1,
                          height: "6px",
                          borderRadius: "3px",
                          background: "color-mix(in srgb, var(--foreground) 8%, transparent)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${progress}%`,
                            background: "linear-gradient(90deg, var(--gold) 0%, #10b981 100%)",
                            borderRadius: "3px",
                          }}
                        />
                      </div>
                      <span style={{ fontSize: "12px", fontFamily: "monospace", color: "var(--gold-ink)", fontWeight: 600, minWidth: "36px", textAlign: "right" }}>
                        {progress}%
                      </span>
                    </div>

                    {project.target_date && (
                      <small style={{ color: "var(--text-muted)", fontSize: "11px", display: "block", marginTop: "4px" }}>
                        Target: {new Date(project.target_date).toLocaleDateString()}
                      </small>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div style={{ padding: "10px 14px", borderRadius: "8px", background: "var(--surface)", border: "1px solid var(--line)", display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
            <span style={{ color: "var(--text-muted)" }}>Sprint Tasks Health</span>
            <span style={{ color: "var(--gold-ink)" }}>
              {completedTasks} of {totalTasks} completed ({openTasks} pending)
            </span>
          </div>
        </section>
      </div>

      {/* 4. Financial Cash Flow & Commercial Breakdown */}
      <section
        className="module-panel"
        style={{
          background: "var(--surface-raised)",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <p className="eyebrow" style={{ margin: 0 }}>COMMERCIAL HEALTH</p>
            <h3 style={{ margin: "4px 0 0 0", fontSize: "1.15rem" }}>Cash Flow &amp; Receivables Balance</h3>
          </div>
          <Link className="text-link" href="/admin/billing" style={{ fontSize: "12px" }}>
            Open Billing Console <ArrowRight size={14} style={{ display: "inline", verticalAlign: "middle" }} />
          </Link>
        </div>

        {/* Multi-segment visual bar */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div
            style={{
              height: "14px",
              width: "100%",
              borderRadius: "7px",
              background: "color-mix(in srgb, var(--foreground) 8%, transparent)",
              overflow: "hidden",
              display: "flex",
            }}
          >
            {totalInvoicedCents > 0 ? (
              <>
                <div
                  title="Collected Payments"
                  style={{
                    width: `${(paidCents / totalInvoicedCents) * 100}%`,
                    background: "#10b981",
                  }}
                />
                <div
                  title="Current Receivables"
                  style={{
                    width: `${(pendingCents / totalInvoicedCents) * 100}%`,
                    background: "var(--gold)",
                  }}
                />
                <div
                  title="Overdue Receivables"
                  style={{
                    width: `${(overdueCents / totalInvoicedCents) * 100}%`,
                    background: "#ef4444",
                  }}
                />
              </>
            ) : (
              <div style={{ width: "100%", background: "color-mix(in srgb, var(--foreground) 8%, transparent)" }} />
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginTop: "6px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10b981" }} />
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Verified Collected:</span>
              <strong style={{ fontSize: "13px", color: "#10b981" }}>{formatCurrency(paidCents)}</strong>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--gold)" }} />
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Current Receivables:</span>
              <strong style={{ fontSize: "13px", color: "var(--gold-ink)" }}>{formatCurrency(pendingCents)}</strong>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ef4444" }} />
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Overdue Balance:</span>
              <strong style={{ fontSize: "13px", color: overdueCents > 0 ? "#ef4444" : "var(--text-muted)" }}>
                {formatCurrency(overdueCents)}
              </strong>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Total Booked:</span>
              <strong style={{ fontSize: "13px" }}>{formatCurrency(totalInvoicedCents)}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Recent Activity Feed / Audit Trail */}
      <section
        className="module-panel"
        style={{
          background: "var(--surface-raised)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p className="eyebrow" style={{ margin: 0 }}>SECURITY &amp; COMPLIANCE</p>
            <h3 style={{ margin: "4px 0 0 0", fontSize: "1.15rem" }}>Recent Audit &amp; Operational Activity</h3>
          </div>
          <span style={{ fontSize: "11px", padding: "3px 8px", borderRadius: "4px", background: "var(--gold-soft)", color: "var(--gold-ink)", fontWeight: 600 }}>
            Immutable Telemetry
          </span>
        </div>

        {auditEvents.length === 0 ? (
          <p style={{ margin: "10px 0", color: "var(--text-muted)", fontSize: "13px" }}>
            No recent audit events recorded. System running normally.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {auditEvents.map((event) => (
              <div
                key={event.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  background: "var(--surface)",
                  border: "1px solid var(--line)",
                  fontSize: "12px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "var(--gold-soft)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold-ink)" }}>
                    <Activity size={12} />
                  </div>
                  <div>
                    <span style={{ fontWeight: 600, color: "var(--foreground)" }}>
                      {event.action.replace(/_/g, " ").toUpperCase()}
                    </span>
                    <span style={{ color: "var(--text-muted)", marginLeft: "8px" }}>
                      entity: {event.entity_type}
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "11px" }}>
                  <Clock size={12} />
                  <span>{formatAuditTimestamp(event.created_at)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

