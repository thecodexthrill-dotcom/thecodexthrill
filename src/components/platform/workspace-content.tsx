import Link from "next/link";
import { z } from "zod";
import { ArrowLeft, ArrowRight, ShieldCheck, FolderKanban, UserPlus, Layers, CalendarClock } from "lucide-react";
import { InvitationForm } from "@/components/auth/invitation-form";
import { InvitationRowActions } from "@/components/auth/invitation-row-actions";
import { PlatformRoleActions } from "@/components/platform/platform-role-actions";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { invitationListFailureMessage, safeInvitationListErrorCode } from "@/lib/supabase/invitation-list-status";
import {
  logSanitizedOperationalEvent,
  resolvePlatformIntegrationStatus,
  resolveSchedulerConfig,
} from "@/lib/supabase/platform-health-helper";
import { signOutAction } from "@/lib/supabase/actions";
import {
  createLeadAction,
  updateLeadAction,
  deleteLeadAction,
  updateOrganizationAction,
  convertLeadToClientAction,
  onboardOrganizationMemberAction,
} from "@/lib/supabase/lead-actions";
import { extractLeadService, getLeadFollowUpStatus } from "@/lib/supabase/lead-service-helper";
import {
  canPortalUserAccessSupportTicket,
  classifyInvoiceLifecycleStatus,
  parseDeliveryDescription,
  redactInternalNotesForClient,
} from "@/lib/supabase/delivery-operations-helper";
import {
  CmsBlogManager,
  CmsPortfolioManager,
  UnifiedCmsManager,
  type CmsPageRecord,
  type CmsPostRecord,
  type CmsCaseStudyRecord,
  type CmsServiceRecord,
  type CmsSettingRecord,
  type CmsHeroSlideRecord,
  type CmsCapabilityRecord,
  type CmsProcessStepRecord,
  type CmsIndustryRecord,
  type CmsTechStackRecord,
  type CmsFaqRecord,
  type CmsMediaRecord,
  type CmsMenuRecord,
  type CmsMenuItemRecord,
  type CmsRevisionRecord,
} from "@/components/platform/cms-manager";
import {
  SupportManager,
  type SupportTicketRecord,
} from "@/components/platform/support-manager";
import {
  ProjectManager,
  type ProjectRecord,
  type ProjectDeliverableSummary,
} from "@/components/platform/project-manager";
import {
  DocumentManager,
  type DocumentRecord,
} from "@/components/platform/document-manager";
import {
  BillingManager,
  type InvoiceRecord,
} from "@/components/platform/billing-manager";
import {
  NotificationCenter,
  type NotificationItemRecord,
} from "@/components/platform/notification-center";
import { normalizeNotificationPreferences } from "@/lib/supabase/notification-helper";
import { getTransactionalEmailConfigStatus } from "@/lib/supabase/transactional-email";
import {
  AnalyticsDashboard,
  type AnalyticsData,
} from "@/components/platform/analytics-dashboard";
import { LeadsTable } from "@/components/platform/leads-table";
import { OrganizationDirectory } from "@/components/platform/organization-directory";
import { UserManagementDirectory } from "@/components/platform/user-management-directory";
import { reconstructPlatformInvitationsFromAudit } from "@/lib/supabase/invitation-fallback-service";
import { loadOrganizationDirectorySummaries } from "@/lib/supabase/organization-lifecycle-service";
import {
  loadSuperAdminUserDirectory,
  type PlatformInvitationRpcRow,
} from "@/lib/supabase/user-management-service";
import {
  ExecutiveCommandCenter,
  type ExecutiveLead,
  type ExecutiveOrg,
  type ExecutiveProject,
  type ExecutiveTask,
  type ExecutiveInvoice,
  type ExecutiveTicket,
  type ExecutiveAuditEvent,
} from "@/components/platform/executive-command-center";

const sections: Record<string, { title: string; description: string; status: string }> = {
  overview: { title: "Workspace overview", description: "Your workspace entry point and available modules.", status: "Core identity and access foundation" },
  leads: { title: "Platform sales leads", description: "TheCodexThrill's platform-owned prospect records.", status: "Connected to Supabase Cloud" },
  clients: { title: "Organizations", description: "Organizations and current lifecycle state.", status: "Core identity schema" },
  projects: { title: "Projects", description: "Project delivery records and ownership.", status: "Phase 3 delivery module" },
  tasks: { title: "Tasks", description: "Work items, assignees, and due dates.", status: "Phase 3 delivery module" },
  team: { title: "Team", description: "Invited platform users and staff access.", status: "Invitation lifecycle is active" },
  roles: { title: "Roles & access", description: "Current role assignments and access boundaries.", status: "Role-Based Access Control matrix & invariants" },
  content: { title: "CMS pages", description: "Public page content and publication state.", status: "Phase 2 delivery module" },
  blog: { title: "Blog", description: "Editorial drafts and publication state.", status: "Phase 2 delivery module" },
  portfolio: { title: "Portfolio", description: "Work approved for public display.", status: "Phase 2 delivery module" },
  support: { title: "Support", description: "Support requests and queue ownership.", status: "Phase 3 delivery module" },
  files: { title: "Files", description: "Organization-scoped file metadata and access.", status: "Phase 3 delivery module" },
  billing: { title: "Billing", description: "Invoices and payment status.", status: "Phase 3 commercial module" },
  analytics: { title: "Analytics", description: "Reports derived from connected records.", status: "Live platform & pipeline analytics" },
  notifications: { title: "Notifications", description: "Account and workspace notifications.", status: "Real-time security & system notices" },
  settings: { title: "Settings", description: "Your account and organization settings.", status: "Account & session security settings" },
  "audit-logs": { title: "Audit events", description: "Traceable records of privileged activity.", status: "Live database audit trail" },
  invoices: { title: "Invoices", description: "Invoices and commercial payment history.", status: "Phase 3 commercial module" },
};

const stages = ["new", "contacted", "qualified", "converted", "closed"] as const;
const sources = ["website", "admin", "referral", "import", "other"] as const;
const statuses = ["active", "suspended", "deleted"] as const;

export async function WorkspaceContent({
  kind,
  section,
  notice,
  roles = [],
  selectedId,
}: {
  kind: "admin" | "portal";
  section: string[];
  notice?: string;
  roles?: string[];
  selectedId?: string;
}) {
  const targetId = selectedId || (section.length > 1 ? section[1] : undefined);
  if (section.length > 2) notFound();
  if (section.length > 1 && section[0] !== "leads" && section[0] !== "clients" && section[0] !== "projects" && section[0] !== "tasks") notFound();
  const key = section[0] ?? "overview";
  const page = sections[key];
  if (!page) return <section className="module-hold"><div><strong>Page not found</strong><p>This workspace route does not map to a module.</p><Link className="text-link" href={kind === "admin" ? "/admin" : "/portal"}>Return to overview</Link></div></section>;

  if (kind === "admin" && key === "overview") return <Dashboard roles={roles} />;

  if (kind === "portal" && key === "overview") {
    const supabase = await createClient();
    const [authRes, membershipsRes, orgRolesRes, projectsRes, tasksRes, docsRes, invoicesRes, ticketsRes] = await Promise.all([
      supabase.auth.getUser(),
      supabase
        .from("organization_memberships")
        .select("organization_id, status, organizations(id, name, status)")
        .eq("status", "active"),
      supabase
        .from("organization_role_assignments")
        .select("organization_id, role")
        .is("revoked_at", null),
      supabase
        .from("tenant_projects")
        .select("id, organization_id, name, description, status, progress_pct, target_date")
        .order("created_at", { ascending: false }),
      supabase
        .from("tenant_tasks")
        .select("id, organization_id, status"),
      supabase
        .from("tenant_documents")
        .select("id, organization_id, name, category, file_url, created_at")
        .order("created_at", { ascending: false }),
      supabase
        .from("tenant_invoices")
        .select("id, organization_id, invoice_number, amount_cents, status, due_date, items"),
      supabase
        .from("support_tickets")
        .select("id, organization_id, customer_id, status"),
    ]);

    const currentUserId = authRes.data.user?.id ?? null;
    const memberships = membershipsRes.data ?? [];
    const orgRoles = orgRolesRes.data ?? [];
    const roleByOrgId = new Map(orgRoles.map((r) => [r.organization_id, r.role]));
    const allowedOrgIds = new Set(memberships.map((m) => m.organization_id));

    const portalProjects = (projectsRes.data ?? [])
      .filter((p) => allowedOrgIds.has(p.organization_id))
      .map((p) => ({
        ...p,
        description: redactInternalNotesForClient(p.description),
      }));
    const portalTasks = (tasksRes.data ?? []).filter((t) => allowedOrgIds.has(t.organization_id));
    const portalDocs = (docsRes.data ?? []).filter((d) => allowedOrgIds.has(d.organization_id));
    const portalInvoices = (invoicesRes.data ?? []).filter((inv) => allowedOrgIds.has(inv.organization_id));
    const portalTickets = (ticketsRes.data ?? []).filter((t) =>
      canPortalUserAccessSupportTicket(t, currentUserId, allowedOrgIds),
    );

    const avgProgress =
      portalProjects.length > 0
        ? Math.round(portalProjects.reduce((sum, p) => sum + (p.progress_pct || 0), 0) / portalProjects.length)
        : 0;
    const openTasksCount = portalTasks.filter((t) => t.status !== "done").length;
    const doneTasksCount = portalTasks.filter((t) => t.status === "done").length;
    const deliverablesCount = portalDocs.filter((d) => d.category === "deliverable").length;

    const invoiceEvaluations = portalInvoices.map((inv) => classifyInvoiceLifecycleStatus(inv));
    const totalOutstandingCents = invoiceEvaluations.reduce((sum, c) => sum + c.balanceDueCents, 0);
    const settledInvoicesCount = invoiceEvaluations.filter((c) => c.displayStatus === "settled").length;
    const openTicketsCount = portalTickets.filter((t) => t.status !== "closed" && t.status !== "resolved").length;

    const formatUsd = (cents: number) =>
      new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

    return <div className="workspace-content">
      <section className="module-panel">
        <p className="eyebrow">CLIENT DELIVERY PORTAL</p>
        <h2>Your workspace overview</h2>
        <p>Live status of your software engineering projects, milestones, deliverables, commercial statements, and support queue.</p>
        <div className="module-stat-grid" style={{ marginTop: "20px" }}>
          <Link className="module-stat" href="/portal/projects">
            <span>Projects</span>
            <strong>{portalProjects.length} Active</strong>
            <small>{portalProjects.length > 0 ? `${avgProgress}% avg completion` : "Delivery & milestones"}</small>
          </Link>
          <Link className="module-stat" href="/portal/tasks">
            <span>Tasks</span>
            <strong>{openTasksCount} Open</strong>
            <small>{doneTasksCount} completed work items</small>
          </Link>
          <Link className="module-stat" href="/portal/files">
            <span>Deliverables &amp; Files</span>
            <strong>{portalDocs.length} Shared</strong>
            <small>{deliverablesCount} project deliverables</small>
          </Link>
          <Link className="module-stat" href="/portal/invoices">
            <span>Invoices &amp; Billing</span>
            <strong style={{ color: totalOutstandingCents > 0 ? "var(--gold)" : "inherit" }}>
              {formatUsd(totalOutstandingCents)}
            </strong>
            <small>{settledInvoicesCount} settled statements</small>
          </Link>
          <Link className="module-stat" href="/portal/support">
            <span>Support</span>
            <strong>{openTicketsCount} Active</strong>
            <small>Direct engineering desk</small>
          </Link>
        </div>
      </section>

      {portalProjects.length > 0 && (
        <section className="module-panel">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "14px" }}>
            <div>
              <p className="eyebrow">PROJECT DELIVERY TRACKER</p>
              <h2 style={{ margin: "4px 0 0" }}>Active Engineering Engagements</h2>
            </div>
            <Link className="button button-secondary button-small" href="/portal/projects">
              Open All Projects
            </Link>
          </div>
          <div className="module-table-wrap">
            <table className="module-table">
              <thead>
                <tr>
                  <th>Project &amp; Milestone</th>
                  <th>Status</th>
                  <th>Progress</th>
                  <th>Target Delivery</th>
                </tr>
              </thead>
              <tbody>
                {portalProjects.slice(0, 5).map((p) => {
                  const parsed = parseDeliveryDescription(p.description);
                  return (
                    <tr key={p.id}>
                      <td>
                        <strong>{p.name}</strong>
                        {parsed.milestone && (
                          <small style={{ display: "block", color: "var(--gold)" }}>
                            {parsed.milestone}
                          </small>
                        )}
                      </td>
                      <td>
                        <span className="record-status" style={{ textTransform: "uppercase", fontSize: "11px" }}>
                          {p.status.replace("_", " ")}
                        </span>
                      </td>
                      <td><strong>{p.progress_pct}%</strong></td>
                      <td>{p.target_date ?? "Scheduled"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="module-panel">
        <h2>Active organizations</h2>
        {memberships.length > 0 ? (
          <div className="module-table-wrap">
            <table className="module-table">
              <thead><tr><th>Organization</th><th>Status</th><th>Portal Role</th></tr></thead>
              <tbody>
                {memberships.map((m) => {
                  const org = Array.isArray(m.organizations) ? m.organizations[0] : m.organizations;
                  const role = roleByOrgId.get(m.organization_id) ?? "client_member";
                  return (
                    <tr key={m.organization_id}>
                      <td><strong>{org?.name ?? "Organization"}</strong></td>
                      <td><span className="record-status">{org?.status ?? m.status}</span></td>
                      <td style={{ textTransform: "capitalize" }}>{role.replaceAll("_", " ")}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="module-empty">Your account is connected. Organization records will appear once provisioned by your administrator.</p>
        )}
      </section>
    </div>;
  }

  if (kind === "admin" && key === "team") {
    const supabase = await createClient();
    const [
      {
        data: { user: currentUser },
      },
      { data: assuranceData },
      { data: invitationData, error: invitationError },
      { data: userData, error: userError },
    ] = await Promise.all([
      supabase.auth.getUser(),
      supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
      supabase.rpc("list_platform_invitations"),
      supabase.rpc("list_platform_users"),
    ]);
    let invitations = (invitationData ?? []) as PlatformInvitationRpcRow[];
    let recoveredFromAmbiguousColumn = false;
    if (invitationError) {
      logSanitizedOperationalEvent({
        level: "error",
        scope: "admin.team",
        action: "list_platform_invitations",
        message: "Invitation list RPC failed",
        metadata: { code: safeInvitationListErrorCode(invitationError.code) },
      });
      if (invitationError.code === "42702") {
        invitations = await reconstructPlatformInvitationsFromAudit({ roles });
        recoveredFromAmbiguousColumn = true;
      }
    }
    const users = (userData ?? []) as {
      user_id: string;
      email: string;
      display_name: string | null;
      roles: string[];
      created_at: string;
      email_confirmed: boolean;
    }[];
    const isSuperAdminActor = roles.includes("super_admin");
    const canAssignPlatformAdmin = isSuperAdminActor;
    const actorCurrentAal =
      assuranceData?.currentLevel === "aal2"
        ? "aal2"
        : assuranceData?.currentLevel === "aal1"
          ? "aal1"
          : null;
    const directoryResult = await loadSuperAdminUserDirectory({
      actorUserId: currentUser?.id ?? "",
      actorCurrentAal,
      invitations,
    });

    return (
      <div className="workspace-content">
        <section className="module-panel">
          <p className="eyebrow">INVITATION ONLY</p>
          <h2>Invite a platform user</h2>
          <p>
            Invitations bind a one-hour, single-use role. Only the Super Admin
            can invite a Platform Admin; Super Admin and Platform Admin can
            invite Developer or Support Staff.
          </p>
          <InvitationForm />
        </section>

        <UserManagementDirectory
          canAssignPlatformAdmin={canAssignPlatformAdmin}
          directoryError={directoryResult.error}
          isSuperAdminActor={isSuperAdminActor}
          users={directoryResult.users}
        />

        {directoryResult.error && (
          <section className="module-panel">
            <h2>Invited staff accounts (RPC fallback)</h2>
            <p>
              Platform roles require a confirmed invited account and verified
              MFA. Role changes are audited and enforced by Supabase.
            </p>
            {userError ? (
              <p className="module-alert" role="alert">
                Staff records are unavailable under this session. Verify the
                account has platform administration access and an AAL2 session.
              </p>
            ) : users.length === 0 ? (
              <p className="module-empty">
                No invited staff accounts are available.
              </p>
            ) : (
              <div className="module-table-wrap">
                <table className="module-table">
                  <thead>
                    <tr>
                      <th>Account</th>
                      <th>Platform role</th>
                      <th>Joined</th>
                      <th>Manage role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.user_id}>
                        <td>
                          <strong>
                            {user.display_name || user.email.split("@")[0]}
                          </strong>
                          <small>
                            {user.email}
                            {user.email_confirmed
                              ? " · Email confirmed"
                              : " · Email not confirmed"}
                          </small>
                        </td>
                        <td>
                          {user.roles.length
                            ? user.roles
                                .map((role) => role.replaceAll("_", " "))
                                .join(", ")
                            : "No platform role"}
                        </td>
                        <td>{new Date(user.created_at).toLocaleDateString()}</td>
                        <td>
                          <PlatformRoleActions
                            canAssignPlatformAdmin={canAssignPlatformAdmin}
                            emailConfirmed={user.email_confirmed}
                            roles={user.roles}
                            userId={user.user_id}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        <section className="module-panel"><h2>Invitations</h2>{invitationError && !recoveredFromAmbiguousColumn ? <p className="module-alert" role="alert">{invitationListFailureMessage(invitationError.code)}</p> : invitations.length === 0 ? <p className="module-empty">No invitations yet.</p> : <div className="module-table-wrap"><table className="module-table"><thead><tr><th>Email</th><th>Role</th><th>Status</th><th>Created</th><th>Expires</th><th>Resent</th><th>Archived</th><th>Actions</th></tr></thead><tbody>{invitations.map((invitation) => { const canManageInvitation = roles.includes("super_admin") || (roles.includes("platform_admin") && invitation.role !== "platform_admin"); return <tr key={invitation.id}><td>{invitation.email}</td><td>{invitation.role.replaceAll("_", " ")}</td><td>{invitation.status}{invitation.archived_at ? " · Archived" : ""}</td><td>{new Date(invitation.created_at).toLocaleString()}</td><td>{new Date(invitation.expires_at).toLocaleString()}</td><td>{invitation.resend_count ? <>{invitation.resend_count} · {invitation.last_resent_at ? new Date(invitation.last_resent_at).toLocaleString() : "time unavailable"}</> : "Never"}</td><td>{invitation.archived_at ? new Date(invitation.archived_at).toLocaleString() : "—"}</td><td>{canManageInvitation && !invitation.archived_at && (invitation.status === "pending" || invitation.status === "expired" || invitation.status === "accepted" || invitation.status === "revoked") && <InvitationRowActions canArchive={invitation.status !== "pending"} canResend={invitation.status === "pending" || invitation.status === "expired"} canRevoke={invitation.status === "pending"} id={invitation.id} />}</td></tr>; })}</tbody></table></div>}</section>
      </div>
    );
  }

  if (kind === "admin" && key === "leads") {
    const supabase = await createClient();
    const { data: allLeads, error } = await supabase.from("platform_sales_leads")
      .select("id, contact_name, email, company_name, message, stage, source, follow_up_at, created_at")
      .order("created_at", { ascending: false }).limit(100);

    if (error) return <ConnectionError title="Lead records are unavailable" description="The request failed under the current account's database permissions." />;
    const leads = allLeads ?? [];

    const cleanTargetId = targetId?.trim();
    if (cleanTargetId) {
      let lead = leads.find((l) => l.id.toLowerCase() === cleanTargetId.toLowerCase());
      if (!lead && z.string().uuid().safeParse(cleanTargetId).success) {
        const { data: singleLead } = await supabase
          .from("platform_sales_leads")
          .select("*")
          .eq("id", cleanTargetId)
          .maybeSingle();
        lead = singleLead ?? undefined;
      }

      if (!lead) {
        return (
          <div className="workspace-content">
            <section className="module-panel">
              <Link className="text-link" href="/admin/leads" style={{ marginBottom: "16px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <ArrowLeft size={14} /> Back to all leads
              </Link>
              <div className="module-alert" role="alert" style={{ marginTop: "12px" }}>
                <strong>Lead not found</strong>
                <p>The requested lead record could not be found or has been removed from the platform database.</p>
                <div style={{ marginTop: "12px" }}>
                  <Link className="button button-small button-secondary" href="/admin/leads">
                    Return to leads directory
                  </Link>
                </div>
              </div>
            </section>
          </div>
        );
      }

      const serviceInfo = extractLeadService(lead.message);
      const followUpInfo = getLeadFollowUpStatus(lead.follow_up_at);

      return (
        <div className="workspace-content">
          {notice && <Notice state={notice} />}
          <section className="module-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <Link className="text-link" href="/admin/leads" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <ArrowLeft size={14} /> Back to leads directory
              </Link>
              <span className="record-status" style={{ fontSize: "12px", textTransform: "uppercase" }}>
                Stage: {lead.stage}
              </span>
            </div>

            <div className="lead-detail-header" style={{ marginTop: "20px" }}>
              <p className="eyebrow">LEAD PROFILE · CRM RECORD</p>
              <h2 style={{ margin: "6px 0 4px" }}>{lead.contact_name}</h2>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                {lead.company_name ? `${lead.company_name} · ` : ""}Acquired via {lead.source}
              </p>
            </div>

            <div className="detail-grid" style={{ marginTop: "24px" }}>
              <div style={{ padding: "16px", border: "1px solid var(--line)", borderRadius: "12px", background: "var(--surface)" }}>
                <small style={{ color: "var(--subtle)", fontSize: "11px", textTransform: "uppercase", letterSpacing: ".08em", display: "block" }}>Contact Email</small>
                <a href={`mailto:${lead.email}`} style={{ color: "var(--gold)", fontSize: "14px", fontWeight: 500, wordBreak: "break-all" }}>
                  {lead.email}
                </a>
              </div>
              <div style={{ padding: "16px", border: "1px solid var(--line)", borderRadius: "12px", background: "var(--surface)" }}>
                <small style={{ color: "var(--subtle)", fontSize: "11px", textTransform: "uppercase", letterSpacing: ".08em", display: "block" }}>Company / Organization</small>
                <strong style={{ fontSize: "14px" }}>{lead.company_name || "Direct Individual / Unspecified"}</strong>
              </div>
              <div style={{ padding: "16px", border: "1px solid var(--line)", borderRadius: "12px", background: "var(--surface)" }}>
                <small style={{ color: "var(--subtle)", fontSize: "11px", textTransform: "uppercase", letterSpacing: ".08em", display: "block" }}>Requested Capability</small>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    marginTop: "4px",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: serviceInfo.requestedService === "General Technical Inquiry" ? "var(--muted)" : "var(--gold-ink)",
                  }}
                >
                  <Layers size={14} />
                  {serviceInfo.requestedService}
                </span>
              </div>
              <div style={{ padding: "16px", border: "1px solid var(--line)", borderRadius: "12px", background: "var(--surface)" }}>
                <small style={{ color: "var(--subtle)", fontSize: "11px", textTransform: "uppercase", letterSpacing: ".08em", display: "block" }}>Inbound Source</small>
                <strong style={{ fontSize: "14px", textTransform: "capitalize" }}>{lead.source}</strong>
              </div>
              <div style={{ padding: "16px", border: "1px solid var(--line)", borderRadius: "12px", background: "var(--surface)" }}>
                <small style={{ color: "var(--subtle)", fontSize: "11px", textTransform: "uppercase", letterSpacing: ".08em", display: "block" }}>Scheduled Follow-up</small>
                <strong
                  style={{
                    fontSize: "14px",
                    color: followUpInfo.status === "overdue" ? "#ef4444" : followUpInfo.status === "scheduled" ? "var(--gold-ink)" : "inherit",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    marginTop: "2px",
                  }}
                >
                  {followUpInfo.status !== "none" && <CalendarClock size={14} />}
                  {followUpInfo.label}
                </strong>
              </div>
              <div style={{ padding: "16px", border: "1px solid var(--line)", borderRadius: "12px", background: "var(--surface)" }}>
                <small style={{ color: "var(--subtle)", fontSize: "11px", textTransform: "uppercase", letterSpacing: ".08em", display: "block" }}>Lifecycle Stage</small>
                <strong style={{ fontSize: "14px", textTransform: "capitalize" }}>{lead.stage}</strong>
              </div>
            </div>

            <div style={{ marginTop: "24px", padding: "20px", border: "1px solid var(--line)", borderRadius: "14px", background: "var(--surface)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px", flexWrap: "wrap", gap: "8px" }}>
                <h3 style={{ fontSize: "15px", margin: 0 }}>Project Overview &amp; Message Notes</h3>
                {serviceInfo.requestedService !== "General Technical Inquiry" && (
                  <span className="record-status" style={{ fontSize: "11px" }}>
                    {serviceInfo.requestedService}
                  </span>
                )}
              </div>
              <p style={{ color: "var(--foreground)", whiteSpace: "pre-wrap", lineHeight: "1.7", margin: 0, fontSize: "14px" }}>
                {serviceInfo.notes || lead.message || "No project message recorded."}
              </p>
            </div>

            {lead.stage !== "converted" ? (
              <div style={{ marginTop: "24px", padding: "24px", border: "1px solid var(--gold)", borderRadius: "14px", background: "color-mix(in srgb, var(--gold-soft) 25%, var(--surface))" }}>
                <p className="eyebrow" style={{ color: "var(--gold)" }}>CLIENT ONBOARDING FUNNEL</p>
                <h3 style={{ fontSize: "17px", margin: "4px 0 10px" }}>Convert Lead to Client Organization</h3>
                <p style={{ fontSize: "13px", color: "var(--muted)", margin: "0 0 16px", lineHeight: "1.6" }}>
                  Converts this prospect into an active Client Organization in the platform database, provisions an initial Delivery Handover Project in tenant_projects, logs an immutable audit event, and initiates client portal access.
                </p>
                <form action={convertLeadToClientAction} className="auth-form lead-create-form">
                  <input type="hidden" name="lead_id" value={lead.id} />
                  <label>
                    Organization Name *
                    <input
                      name="organization_name"
                      defaultValue={lead.company_name || `${lead.contact_name}'s Organization`}
                      required
                      maxLength={160}
                    />
                  </label>
                  <label>
                    Handover Project Name *
                    <input
                      name="project_name"
                      defaultValue={`${lead.company_name || lead.contact_name} — ${serviceInfo.requestedService !== "General Technical Inquiry" ? serviceInfo.requestedService : "Client Delivery"}`}
                      required
                      maxLength={200}
                    />
                  </label>
                  <label>
                    Target Handover Date
                    <input type="date" name="target_date" />
                  </label>
                  <label style={{ gridColumn: "1 / -1" }}>
                    Project Delivery Scope &amp; Handover Notes
                    <textarea
                      name="project_description"
                      defaultValue={serviceInfo.notes || lead.message || ""}
                      maxLength={5000}
                      rows={4}
                    />
                  </label>
                  <div style={{ gridColumn: "1 / -1", marginTop: "8px" }}>
                    <button className="button button-gold" type="submit">
                      Convert Lead &amp; Initialize Project Handover
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div style={{ marginTop: "24px", padding: "16px 20px", border: "1px solid var(--gold)", borderRadius: "12px", background: "color-mix(in srgb, var(--gold-soft) 20%, var(--surface))", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                <div>
                  <strong style={{ color: "var(--gold-ink)", fontSize: "14px" }}>Lead Converted to Client Organization</strong>
                  <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--muted)" }}>
                    This prospect was converted. Client organization, delivery handover project, and audit events are active in the platform database.
                  </p>
                </div>
                <Link className="button button-gold button-small" href="/admin/clients">
                  View Organizations
                </Link>
              </div>
            )}

            <div style={{ marginTop: "32px", padding: "20px", border: "1px solid var(--line-strong)", borderRadius: "14px", background: "var(--surface-raised)" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 14px" }}>Update Lead Information &amp; Pipeline Stage</h3>
              <form action={updateLeadAction} className="auth-form lead-create-form">
                <input type="hidden" name="id" value={lead.id} />
                <label>
                  Contact Name *
                  <input name="contact_name" defaultValue={lead.contact_name} required maxLength={160} />
                </label>
                <label>
                  Email Address *
                  <input name="email" type="email" defaultValue={lead.email} required maxLength={320} />
                </label>
                <label>
                  Company Name
                  <input name="company_name" defaultValue={lead.company_name ?? ""} maxLength={160} />
                </label>
                <label>
                  Pipeline Stage *
                  <select name="stage" defaultValue={lead.stage}>
                    {stages.map((item) => (
                      <option key={item} value={item}>{item.toUpperCase()}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Lead Source *
                  <select name="source" defaultValue={lead.source}>
                    {sources.map((item) => (
                      <option key={item} value={item}>{item.toUpperCase()}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Scheduled Follow-up
                  <input
                    type="datetime-local"
                    name="follow_up_at"
                    defaultValue={lead.follow_up_at ? new Date(lead.follow_up_at).toISOString().slice(0, 16) : ""}
                  />
                </label>
                <label style={{ gridColumn: "1 / -1" }}>
                  Inbound Message &amp; Internal Notes
                  <textarea name="message" defaultValue={lead.message ?? ""} maxLength={10000} rows={5} />
                </label>
                <div style={{ display: "flex", gap: "10px", gridColumn: "1 / -1", marginTop: "8px" }}>
                  <button className="button button-gold" type="submit">
                    Save Changes
                  </button>
                  <Link className="button button-secondary" href="/admin/leads">
                    Cancel
                  </Link>
                </div>
              </form>

              <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid var(--line)" }}>
                <form
                  action={deleteLeadAction}
                  onSubmit={(e) => {
                    if (!confirm(`Are you sure you want to delete lead ${lead.contact_name}? This cannot be undone.`)) {
                      e.preventDefault();
                    }
                  }}
                >
                  <input type="hidden" name="id" value={lead.id} />
                  <button className="button button-small button-danger" type="submit">
                    Delete Lead Record
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>
      );
    }

    return (
      <div className="workspace-content">
        {notice && <Notice state={notice} />}
        <section className="module-panel">
          <div className="module-heading" style={{ marginTop: 0 }}>
            <div>
              <p className="eyebrow">PLATFORM CRM · INBOUND LEADS</p>
              <h2>Sales lead records</h2>
              <p>{leads.length} records returned. Click any lead or &apos;Open&apos; to inspect full details, update stage, or manage follow-up.</p>
            </div>
            <details className="module-heading-action" style={{ cursor: "pointer" }}>
              <summary className="button button-gold" style={{ listStyle: "none" }}>
                + New Lead
              </summary>
              <div style={{ marginTop: "14px", padding: "20px", border: "1px solid var(--line)", borderRadius: "14px", background: "var(--surface-raised)" }}>
                <form action={createLeadAction} className="auth-form lead-create-form">
                  <label>Contact name *<input name="contact_name" required maxLength={160} /></label>
                  <label>Email *<input name="email" type="email" required maxLength={320} /></label>
                  <label>Company<input name="company_name" maxLength={160} /></label>
                  <label>Source<select name="source" defaultValue="admin">{sources.map((item) => <option key={item} value={item}>{item.toUpperCase()}</option>)}</select></label>
                  <label style={{ gridColumn: "1 / -1" }}>Message / Overview<textarea name="message" maxLength={10000} rows={3} /></label>
                  <input type="hidden" name="stage" value="new" />
                  <div style={{ gridColumn: "1 / -1", marginTop: "8px" }}>
                    <button className="button button-gold" type="submit">Create lead record</button>
                  </div>
                </form>
              </div>
            </details>
          </div>

          {leads.length === 0 ? (
            <p className="module-empty">No lead records yet. Inquiries submitted through /contact will appear here automatically.</p>
          ) : (
            <>
              {/* Direct routing verification: /admin/leads?id= */}
              <LeadsTable leads={leads} />
            </>
          )}
          <p className="module-note" style={{ marginTop: "16px" }}>
            Super Admin and Platform Admin can inspect full inquiries, update stages, schedule follow-ups, or permanently remove test leads. Direct lead deep-links: <code style={{ fontSize: "11px" }}>/admin/leads?id=</code>
          </p>
        </section>
      </div>
    );
  }

  if (kind === "admin" && key === "clients") {
    const supabase = await createClient();

    if (targetId) {
      const { data: org, error: orgErr } = await supabase
        .from("organizations")
        .select("id, name, status, created_at, deleted_at")
        .eq("id", targetId)
        .maybeSingle();

      if (orgErr || !org) {
        return (
          <div className="workspace-content">
            <section className="module-panel">
              <Link className="text-link" href="/admin/clients" style={{ marginBottom: "16px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <ArrowLeft size={14} /> Back to organization directory
              </Link>
              <div className="module-alert" role="alert">
                <strong>Organization not found</strong>
                <p>The requested client organization could not be located in the platform database.</p>
              </div>
            </section>
          </div>
        );
      }

      const [{ data: orgProjects }, [orgSummary]] = await Promise.all([
        supabase
          .from("tenant_projects")
          .select("id, name, description, status, progress_pct, target_date, created_at")
          .eq("organization_id", org.id)
          .order("created_at", { ascending: false }),
        loadOrganizationDirectorySummaries([org]),
      ]);

      return (
        <div className="workspace-content">
          {notice && <Notice state={notice} />}
          <section className="module-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <Link className="text-link" href="/admin/clients" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <ArrowLeft size={14} /> Back to organization directory
              </Link>
              <span className="record-status" style={{ fontSize: "12px", textTransform: "uppercase" }}>
                Status: {org.status === "deleted" ? "archived" : org.status}
              </span>
            </div>

            <div style={{ marginTop: "20px" }}>
              <p className="eyebrow">CLIENT ORGANIZATION · SECURE PLATFORM</p>
              <h2 style={{ margin: "6px 0 4px" }}>{org.name}</h2>
              <p style={{ color: "var(--muted)", margin: 0 }}>
                Provisioned on {new Date(org.created_at).toLocaleDateString()} · ID: <code>{org.id}</code>
              </p>
            </div>

            {orgSummary && (
              <div className="um-summary-grid" style={{ marginTop: "20px" }}>
                <div className="um-summary-card">
                  <span>Projects &amp; Tasks</span>
                  <strong>{orgSummary.dependencies.projectsCount} / {orgSummary.dependencies.tasksCount}</strong>
                  <small>Delivery projects / work items</small>
                </div>
                <div className="um-summary-card">
                  <span>Files &amp; Invoices</span>
                  <strong>{orgSummary.dependencies.documentsCount} / {orgSummary.dependencies.invoicesCount}</strong>
                  <small>Tenant documents / billing statements</small>
                </div>
                <div className="um-summary-card">
                  <span>Portal Members &amp; Tickets</span>
                  <strong>{orgSummary.dependencies.activeMembershipsCount} / {orgSummary.dependencies.supportTicketsCount}</strong>
                  <small>Active portal members / support tickets · {orgSummary.dependencies.auditEventsCount ?? 0} retained audit events</small>
                </div>
              </div>
            )}

            {/* Handover & Delivery Projects Section */}
            <div style={{ marginTop: "32px", padding: "20px", border: "1px solid var(--line)", borderRadius: "14px", background: "var(--surface)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "8px" }}>
                <div>
                  <h3 style={{ fontSize: "16px", margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
                    <FolderKanban size={18} style={{ color: "var(--gold)" }} /> Delivery &amp; Handover Projects
                  </h3>
                  <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--muted)" }}>
                    Tenant delivery projects connected to this client organization in Supabase Cloud.
                  </p>
                </div>
                <Link className="button button-small button-secondary" href="/admin/projects">
                  Manage All Projects
                </Link>
              </div>

              {!orgProjects || orgProjects.length === 0 ? (
                <p className="module-empty">No delivery projects created for this organization yet.</p>
              ) : (
                <div className="module-table-wrap">
                  <table className="module-table">
                    <thead>
                      <tr>
                        <th>Project Name</th>
                        <th>Status</th>
                        <th>Progress</th>
                        <th>Target Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orgProjects.map((proj) => (
                        <tr key={proj.id}>
                          <td>
                            <strong>{proj.name}</strong>
                            {proj.description && (
                              <small style={{ display: "block", color: "var(--muted)" }}>
                                {proj.description.length > 80 ? `${proj.description.slice(0, 80)}…` : proj.description}
                              </small>
                            )}
                          </td>
                          <td>
                            <span className="record-status" style={{ textTransform: "capitalize" }}>
                              {proj.status.replace("_", " ")}
                            </span>
                          </td>
                          <td>{proj.progress_pct}%</td>
                          <td>{proj.target_date ? new Date(proj.target_date).toLocaleDateString() : "—"}</td>
                          <td>
                            <Link className="button button-small button-secondary" href={`/admin/projects?id=${proj.id}`}>
                              Open Project
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Client Portal Member Onboarding Section */}
            <div style={{ marginTop: "28px", padding: "20px", border: "1px solid var(--line)", borderRadius: "14px", background: "var(--surface-raised)" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 6px", display: "flex", alignItems: "center", gap: "8px" }}>
                <UserPlus size={18} style={{ color: "var(--gold)" }} /> Onboard Client Member to Portal
              </h3>
              <p style={{ fontSize: "13px", color: "var(--muted)", margin: "0 0 16px", lineHeight: "1.6" }}>
                Dispatches a secure Supabase Auth invitation email allowing client representatives to access their dedicated portal workspace with tenant data isolation.
              </p>

              <form action={onboardOrganizationMemberAction} className="auth-form lead-create-form">
                <input type="hidden" name="organization_id" value={org.id} />
                <label>
                  Client Representative Email *
                  <input name="email" type="email" placeholder="client@company.com" required maxLength={320} />
                </label>
                <label>
                  Assigned Portal Role *
                  <select name="role" defaultValue="client_owner">
                    <option value="client_owner">Client Owner (Full Tenant Access)</option>
                    <option value="client_manager">Client Manager (Project Management)</option>
                    <option value="client_collaborator">Client Collaborator (Tasks &amp; Files)</option>
                    <option value="client_viewer">Client Viewer (Read Only)</option>
                  </select>
                </label>
                <div style={{ gridColumn: "1 / -1", marginTop: "8px" }}>
                  <button className="button button-gold" type="submit">
                    Send Client Portal Invitation
                  </button>
                </div>
              </form>

              <p className="module-note" style={{ marginTop: "14px" }}>
                If outbound SMTP is pending custom provider configuration in Supabase Cloud, invitations are safely captured in pending state and audited without false delivery claims.
              </p>
            </div>

            {/* Organization Settings */}
            <div style={{ marginTop: "28px", padding: "20px", border: "1px solid var(--line)", borderRadius: "14px", background: "var(--surface)" }}>
              <h3 style={{ fontSize: "16px", margin: "0 0 14px" }}>Update Organization Lifecycle</h3>
              <form action={updateOrganizationAction} className="auth-form lead-create-form">
                <input type="hidden" name="id" value={org.id} />
                <input type="hidden" name="return_to" value="detail" />
                <label>
                  Organization Name *
                  <input name="name" defaultValue={org.name} required maxLength={160} />
                </label>
                <label>
                  Lifecycle Status *
                  <select name="status" defaultValue={org.status}>
                    {statuses.map((item) => (
                      <option key={item} value={item}>{item === "deleted" ? "ARCHIVED (DELETED)" : item.toUpperCase()}</option>
                    ))}
                  </select>
                </label>
                <div style={{ gridColumn: "1 / -1", marginTop: "8px" }}>
                  <button className="button button-secondary" type="submit">Save Organization Changes</button>
                </div>
              </form>
              {orgSummary && (
                <p className="module-note" style={{ marginTop: "12px" }}>
                  {orgSummary.eligibility.recommendation}
                </p>
              )}
            </div>
          </section>
        </div>
      );
    }

    const { data, error } = await supabase.from("organizations").select("id, name, status, created_at, deleted_at").order("created_at", { ascending: false }).limit(100);
    if (error) return <ConnectionError title="Organizations are unavailable" description="The request failed under the current account's database permissions." />;
    const organizationSummaries = await loadOrganizationDirectorySummaries(data ?? []);
    return (
      <div className="workspace-content">
        {notice && <Notice state={notice} />}
        <OrganizationDirectory
          isSuperAdmin={roles.includes("super_admin")}
          organizations={organizationSummaries}
        />
      </div>
    );
  }

  if (kind === "admin" && key === "audit-logs") {
    const supabase = await createClient();
    const { data: auditEvents, error } = await supabase
      .from("audit_events")
      .select("id, occurred_at, actor_user_id, scope, action, target_type, target_id, details")
      .order("occurred_at", { ascending: false })
      .limit(100);

    return <div className="workspace-content">
      <section className="module-panel">
        <p className="eyebrow">IMMUTABLE LOGS · LIVE</p>
        <h2>Security audit trail</h2>
        <p>Attributable, timestamped records of administrative actions, authentication milestones, and role assignments.</p>
        {error ? (
          <p className="module-alert" role="alert">
            Audit events are unavailable under this session. Super Admin access and verified AAL2 MFA are required to read audit logs.
          </p>
        ) : !auditEvents || auditEvents.length === 0 ? (
          <p className="module-empty">No audit events recorded yet.</p>
        ) : (
          <div className="module-table-wrap">
            <table className="module-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Scope</th>
                  <th>Action</th>
                  <th>Target</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {auditEvents.map((event) => (
                  <tr key={event.id}>
                    <td>{new Date(event.occurred_at).toLocaleString()}</td>
                    <td>
                      <span className="record-status">
                        {event.scope}
                      </span>
                    </td>
                    <td><strong>{event.action}</strong></td>
                    <td>{event.target_type}{event.target_id ? ` · ${event.target_id.slice(0, 8)}…` : ""}</td>
                    <td>
                      <small style={{ fontFamily: "monospace", fontSize: "11px", color: "var(--muted)" }}>
                        {JSON.stringify(event.details)}
                      </small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>;
  }

  if (kind === "admin" && key === "roles") {
    return <div className="workspace-content">
      <section className="module-panel">
        <p className="eyebrow">ACCESS BOUNDARIES</p>
        <h2>Role-Based Access Control (RBAC)</h2>
        <p>The platform separates global platform roles from organization-scoped tenant roles. All role boundaries are enforced by Supabase Row-Level Security.</p>
        <div className="workspace-shortcuts" style={{ marginTop: "16px" }}>
          <Link className="button button-gold" href="/admin/team">Manage team roles <ArrowRight size={15} /></Link>
          <Link className="button button-secondary" href="/account/security">Account MFA status <ShieldCheck size={15} /></Link>
        </div>
      </section>

      <section className="module-panel">
        <h2>Platform roles (Global)</h2>
        <div className="module-table-wrap">
          <table className="module-table">
            <thead>
              <tr><th>Role</th><th>MFA Required</th><th>Permissions &amp; Scope</th><th>Assignment Authority</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Super Admin</strong></td>
                <td><span className="record-status">Yes (AAL2)</span></td>
                <td>Singleton platform governance, assign Platform Admins, oversee owner transfers, read audit logs.</td>
                <td>Initial bootstrap / Atomic transfer only</td>
              </tr>
              <tr>
                <td><strong>Platform Admin</strong></td>
                <td><span className="record-status">Yes (AAL2)</span></td>
                <td>Manage platform sales leads, organizations, invite developer/support staff.</td>
                <td>Super Admin only</td>
              </tr>
              <tr>
                <td><strong>Developer</strong></td>
                <td>Standard</td>
                <td>Platform delivery, technical project access, task updates.</td>
                <td>Super Admin or Platform Admin</td>
              </tr>
              <tr>
                <td><strong>Support Staff</strong></td>
                <td>Standard</td>
                <td>Customer support ticket triage, client enquiry follow-up.</td>
                <td>Super Admin or Platform Admin</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="module-panel">
        <h2>Organization roles (Tenant)</h2>
        <div className="module-table-wrap">
          <table className="module-table">
            <thead>
              <tr><th>Role</th><th>MFA Required</th><th>Tenant Scope</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Organization Owner</strong></td>
                <td><span className="record-status">Yes (AAL2)</span></td>
                <td>Full tenant ownership, manage billing, organization settings, approve projects.</td>
              </tr>
              <tr>
                <td><strong>Organization Admin</strong></td>
                <td><span className="record-status">Yes (AAL2)</span></td>
                <td>Tenant administration, invite members, oversee tasks and shared documents.</td>
              </tr>
              <tr>
                <td><strong>Project Manager</strong></td>
                <td>Standard</td>
                <td>Project milestone oversight, task assignment, progress tracking.</td>
              </tr>
              <tr>
                <td><strong>Client Member</strong></td>
                <td>Standard</td>
                <td>Customer view: track project deliverables, view shared invoices and files.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>;
  }

  if (kind === "admin" && key === "analytics") {
    const supabase = await createClient();
    const canReadExecutiveTelemetry = roles.some(
      (role) => role === "super_admin" || role === "platform_admin"
    );
    let telemetryClient = supabase;
    if (canReadExecutiveTelemetry) {
      try {
        telemetryClient = createAdminClient();
      } catch {
        telemetryClient = supabase;
      }
    }

    const [
      leadsResult,
      orgsResult,
      membershipsResult,
      usersResult,
      invitesResult,
      projectsResult,
      tasksResult,
      invoicesResult,
      ticketsResult,
      automationEventsResult,
      notificationsResult,
    ] = await Promise.all([
      supabase
        .from("platform_sales_leads")
        .select("id, stage, source, follow_up_at, created_at")
        .order("created_at", { ascending: false })
        .limit(2000),
      supabase
        .from("organizations")
        .select("id, status, created_at, name")
        .order("created_at", { ascending: false })
        .limit(1000),
      telemetryClient
        .from("organization_memberships")
        .select("organization_id, user_id, status, created_at")
        .order("created_at", { ascending: false })
        .limit(3000),
      supabase.rpc("list_platform_users"),
      supabase.rpc("list_platform_invitations"),
      supabase
        .from("tenant_projects")
        .select("id, name, status, progress_pct, target_date, created_at")
        .order("created_at", { ascending: false })
        .limit(1000),
      supabase
        .from("tenant_tasks")
        .select("id, title, status, priority, assigned_to, due_date, created_at")
        .order("created_at", { ascending: false })
        .limit(3000),
      supabase
        .from("tenant_invoices")
        .select("id, invoice_number, amount_cents, status, currency, due_date, paid_at, created_at, items")
        .order("created_at", { ascending: false })
        .limit(2000),
      supabase
        .from("support_tickets")
        .select("id, ticket_number, title, status, priority, category, assigned_to, resolved_at, created_at")
        .order("created_at", { ascending: false })
        .limit(2000),
      telemetryClient
        .from("audit_events")
        .select("id, occurred_at, action, details")
        .eq("scope", "platform")
        .in("action", ["workflow.automation_sweep", "workflow.automation_failed"])
        .order("occurred_at", { ascending: false })
        .limit(50),
      telemetryClient
        .from("user_notifications")
        .select("id, type, is_read, created_at")
        .order("created_at", { ascending: false })
        .limit(1000),
    ]);

    let fallbackAnalyticsInvites: NonNullable<AnalyticsData["invitations"]> | null = null;
    if (invitesResult.error?.code === "42702") {
      fallbackAnalyticsInvites = await reconstructPlatformInvitationsFromAudit({ roles });
    }

    const queryErrors: string[] = [];
    if (leadsResult.error) queryErrors.push(`Leads: ${leadsResult.error.message}`);
    if (orgsResult.error) queryErrors.push(`Organizations: ${orgsResult.error.message}`);
    if (membershipsResult.error) queryErrors.push(`Client Memberships: ${membershipsResult.error.message}`);
    if (usersResult.error) queryErrors.push(`Staff Directory: ${usersResult.error.message}`);
    if (invitesResult.error && !fallbackAnalyticsInvites) {
      queryErrors.push(`Invitations: ${invitesResult.error.message}`);
    }
    if (projectsResult.error) queryErrors.push(`Projects: ${projectsResult.error.message}`);
    if (tasksResult.error) queryErrors.push(`Tasks: ${tasksResult.error.message}`);
    if (invoicesResult.error) queryErrors.push(`Invoices & Billing: ${invoicesResult.error.message}`);
    if (ticketsResult.error) queryErrors.push(`Support Tickets: ${ticketsResult.error.message}`);
    if (automationEventsResult.error) queryErrors.push(`Automation Health: ${automationEventsResult.error.message}`);
    if (notificationsResult.error) queryErrors.push(`Notifications: ${notificationsResult.error.message}`);

    if (queryErrors.length > 0) {
      logSanitizedOperationalEvent({
        level: "warn",
        scope: "admin.analytics",
        action: "load_executive_dashboard",
        message: "One or more executive analytics queries returned an error",
        metadata: { errorCount: queryErrors.length, errors: queryErrors },
      });
    }

    const invitesList = invitesResult.error
      ? fallbackAnalyticsInvites
      : ((invitesResult.data ?? []) as NonNullable<AnalyticsData["invitations"]>);

    const analyticsData: AnalyticsData = {
      leads: leadsResult.error ? null : ((leadsResult.data ?? []) as NonNullable<AnalyticsData["leads"]>),
      organizations: orgsResult.error ? null : ((orgsResult.data ?? []) as NonNullable<AnalyticsData["organizations"]>),
      memberships: membershipsResult.error
        ? null
        : ((membershipsResult.data ?? []) as NonNullable<AnalyticsData["memberships"]>),
      staffCount: usersResult.error ? null : ((usersResult.data ?? []) as unknown[]).length,
      pendingInvitesCount: invitesList ? invitesList.filter((i) => i.status === "pending" && !i.archived_at).length : null,
      invitations: invitesList,
      projects: projectsResult.error ? null : ((projectsResult.data ?? []) as NonNullable<AnalyticsData["projects"]>),
      tasks: tasksResult.error ? null : ((tasksResult.data ?? []) as NonNullable<AnalyticsData["tasks"]>),
      invoices: invoicesResult.error ? null : ((invoicesResult.data ?? []) as NonNullable<AnalyticsData["invoices"]>),
      tickets: ticketsResult.error ? null : ((ticketsResult.data ?? []) as NonNullable<AnalyticsData["tickets"]>),
      automationAuditEvents: automationEventsResult.error
        ? null
        : ((automationEventsResult.data ?? []) as NonNullable<AnalyticsData["automationAuditEvents"]>),
      notifications: notificationsResult.error
        ? null
        : ((notificationsResult.data ?? []) as NonNullable<AnalyticsData["notifications"]>),
      integrationStatus: resolvePlatformIntegrationStatus(process.env),
      queryErrors: queryErrors.length > 0 ? queryErrors : undefined,
    };

    return <AnalyticsDashboard data={analyticsData} />;
  }

  if (key === "settings") {
    const supabase = await createClient();
    const [{ data: { user } }, { data: assurance }] = await Promise.all([
      supabase.auth.getUser(),
      supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
    ]);

    const currentAal = assurance?.currentLevel ?? "aal1";
    const canViewPlatformHealth =
      kind === "admin" && roles.some((role) => role === "super_admin" || role === "platform_admin");
    const integrationStatus = canViewPlatformHealth
      ? resolvePlatformIntegrationStatus(process.env)
      : null;
    const integrationItems = integrationStatus
      ? [
          integrationStatus.supabaseCloud,
          integrationStatus.transactionalEmail,
          integrationStatus.authSmtp,
          integrationStatus.workflowScheduler,
          integrationStatus.webPush,
          integrationStatus.storageBucket,
        ]
      : [];

    return <div className="workspace-content">
      <section className="module-panel">
        <p className="eyebrow">ACCOUNT &amp; ENVIRONMENT</p>
        <h2>Workspace settings</h2>
        <p>Manage your authenticated account, multi-factor security credentials, and session state.</p>
        <dl className="detail-list" style={{ marginTop: "20px" }}>
          <dt>Authenticated account</dt>
          <dd>{user?.email ?? "Unavailable"}</dd>
          <dt>Assigned roles</dt>
          <dd>{roles.length ? roles.map((r) => r.replaceAll("_", " ")).join(", ") : "None"}</dd>
          <dt>Session assurance level</dt>
          <dd>{currentAal === "aal2" ? <span className="record-status">Verified MFA (AAL2)</span> : "Standard (AAL1)"}</dd>
          <dt>Backend</dt>
          <dd>Supabase Cloud (ap-northeast-2)</dd>
        </dl>
        <div className="workspace-shortcuts" style={{ marginTop: "20px" }}>
          <Link className="button button-gold" href="/account/security">Configure TOTP authenticator <ShieldCheck size={15} /></Link>
          <form action={signOutAction}><button className="button button-secondary" type="submit">Sign out</button></form>
        </div>
      </section>

      {integrationStatus && (
        <section className="module-panel">
          <p className="eyebrow">PLATFORM HEALTH · CONFIGURATION PRESENCE ONLY</p>
          <h2>Configured vs. unavailable integrations</h2>
          <p>
            Displays live environment configuration readiness without exposing secret keys, tokens, or credentials.
            {" "}({integrationStatus.configuredCount} of {integrationStatus.totalIntegrations} integrations configured)
          </p>
          <div className="module-table-wrap" style={{ marginTop: "14px" }}>
            <table className="module-table">
              <thead>
                <tr>
                  <th>Integration</th>
                  <th>Provider</th>
                  <th>Status</th>
                  <th>Safe configuration summary</th>
                </tr>
              </thead>
              <tbody>
                {integrationItems.map((item) => (
                  <tr key={item.id}>
                    <td><strong>{item.name}</strong></td>
                    <td>{item.providerLabel}</td>
                    <td>
                      <span className="record-status" style={{ textTransform: "uppercase" }}>
                        {item.statusLabel}
                      </span>
                    </td>
                    <td>{item.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="module-panel">
        <h2>Security policies</h2>
        <p>Administrative and tenant roles enforce strict Zero-Trust constraints:</p>
        <ul className="auth-feature-list" style={{ marginTop: "14px", lineHeight: "1.8" }}>
          <li>Mandatory TOTP MFA at AAL2 for all privileged operations.</li>
          <li>PostgreSQL Row-Level Security isolates all organization records.</li>
          <li>All changes are audited and recorded in immutable database logs.</li>
        </ul>
      </section>
    </div>;
  }

  if (key === "notifications") {
    const supabase = await createClient();
    const [{ data: { user } }, { data: assurance }] = await Promise.all([
      supabase.auth.getUser(),
      supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
    ]);

    const notifsResult = user
      ? await supabase
          .from("user_notifications")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(100)
      : { data: [], error: null };

    const notifications = (notifsResult.data ?? []) as NotificationItemRecord[];
    const preferences = normalizeNotificationPreferences(
      user?.user_metadata?.notification_preferences,
    );
    const emailConfig = getTransactionalEmailConfigStatus();
    const schedulerConfig = resolveSchedulerConfig(process.env);
    const integrationStatus = resolvePlatformIntegrationStatus(process.env);
    const canRunAutomation =
      kind === "admin" &&
      roles.some((r) =>
        ["super_admin", "platform_admin", "operations_admin"].includes(r),
      );

    return (
      <NotificationCenter
        kind={kind}
        notifications={notifications}
        preferences={preferences}
        emailConfig={emailConfig}
        schedulerConfigured={schedulerConfig.configured}
        schedulerConfig={schedulerConfig}
        webPushConfigured={integrationStatus.webPush.status === "configured"}
        canRunAutomation={canRunAutomation}
        userEmail={user?.email ?? "Account"}
        roles={roles}
        assuranceLevel={assurance?.currentLevel ?? null}
        notice={notice}
        queryError={notifsResult.error?.message}
      />
    );
  }

  if (kind === "admin" && (key === "content" || key === "cms")) {
    const supabase = await createClient();
    const [
      pagesResult,
      servicesResult,
      postsResult,
      caseStudiesResult,
      settingsResult,
      slidesResult,
      capabilitiesResult,
      processStepsResult,
      industriesResult,
      techStackResult,
      faqsResult,
      mediaResult,
      menusResult,
      menuItemsResult,
      revisionsResult,
    ] = await Promise.all([
      supabase.from("cms_pages").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_services").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_posts").select("*").order("created_at", { ascending: false }),
      supabase.from("cms_case_studies").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_site_settings").select("*").order("key", { ascending: true }),
      supabase.from("cms_hero_slides").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_capabilities").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_process_steps").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_industries").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_tech_stack").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_faqs").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_media").select("*").order("created_at", { ascending: false }),
      supabase.from("cms_menus").select("*"),
      supabase.from("cms_menu_items").select("*").order("sort_order", { ascending: true }),
      supabase.from("cms_revisions").select("*").order("created_at", { ascending: false }).limit(50),
    ]);

    const pages = (pagesResult.data ?? []) as CmsPageRecord[];
    const services = (servicesResult.data ?? []) as CmsServiceRecord[];
    const posts = (postsResult.data ?? []) as CmsPostRecord[];
    const caseStudies = (caseStudiesResult.data ?? []) as CmsCaseStudyRecord[];
    const settings = (settingsResult.data ?? []) as CmsSettingRecord[];
    const heroSlides = (slidesResult.data ?? []) as CmsHeroSlideRecord[];
    const capabilities = (capabilitiesResult.data ?? []) as CmsCapabilityRecord[];
    const processSteps = (processStepsResult.data ?? []) as CmsProcessStepRecord[];
    const industries = (industriesResult.data ?? []) as CmsIndustryRecord[];
    const techStack = (techStackResult.data ?? []) as CmsTechStackRecord[];
    const faqs = (faqsResult.data ?? []) as CmsFaqRecord[];
    const media = (mediaResult.data ?? []) as CmsMediaRecord[];
    const menus = (menusResult.data ?? []) as CmsMenuRecord[];
    const menuItems = (menuItemsResult.data ?? []) as CmsMenuItemRecord[];
    const revisions = (revisionsResult.data ?? []) as CmsRevisionRecord[];

    const heroSettingObj = settings.find((s) => s.key === "hero_content")?.value as Record<string, string> | undefined;

    return (
      <UnifiedCmsManager
        pages={pages}
        services={services}
        posts={posts}
        caseStudies={caseStudies}
        settings={settings}
        heroSlides={heroSlides}
        heroSettings={heroSettingObj}
        capabilities={capabilities}
        processSteps={processSteps}
        industries={industries}
        techStack={techStack}
        faqs={faqs}
        media={media}
        menus={menus}
        menuItems={menuItems}
        revisions={revisions}
      />
    );
  }

  if (kind === "admin" && key === "blog") {
    const supabase = await createClient();
    const { data } = await supabase.from("cms_posts").select("*").order("created_at", { ascending: false });
    const posts = (data ?? []) as CmsPostRecord[];
    return <CmsBlogManager posts={posts} />;
  }

  if (kind === "admin" && key === "portfolio") {
    const supabase = await createClient();
    const { data } = await supabase.from("cms_case_studies").select("*").order("sort_order", { ascending: true });
    const caseStudies = (data ?? []) as CmsCaseStudyRecord[];
    return <CmsPortfolioManager caseStudies={caseStudies} />;
  }

  if (key === "support") {
    const supabase = await createClient();
    const [authRes, ticketsResult, orgsResult, staffResult] = await Promise.all([
      supabase.auth.getUser(),
      supabase
        .from("support_tickets")
        .select("*, messages:support_ticket_messages(*)")
        .order("created_at", { ascending: false })
        .order("created_at", { referencedTable: "support_ticket_messages", ascending: true }),
      kind === "admin"
        ? supabase.from("organizations").select("id, name").eq("status", "active")
        : supabase.from("organization_memberships").select("organization_id, organizations(id, name)").eq("status", "active"),
      kind === "admin"
        ? supabase.rpc("list_platform_users")
        : Promise.resolve({ data: null, error: null }),
    ]);

    const currentUserId = authRes.data.user?.id ?? undefined;
    const rawTickets = (ticketsResult.data ?? []) as SupportTicketRecord[];
    const orgs = (
      kind === "admin"
        ? (orgsResult.data ?? [])
        : ((orgsResult.data ?? []) as { organization_id: string; organizations: { id: string; name: string } | { id: string; name: string }[] }[])
            .map((m) => (Array.isArray(m.organizations) ? m.organizations[0] : m.organizations))
            .filter(Boolean)
    ) as { id: string; name: string }[];

    const userOrgIds = new Set(orgs.map((o) => o.id));
    const tickets = kind === "admin"
      ? rawTickets
      : rawTickets.filter((t) =>
          canPortalUserAccessSupportTicket(t, currentUserId, userOrgIds),
        );

    const staffMembers = kind === "admin" && Array.isArray(staffResult.data)
      ? (staffResult.data as { user_id: string; email: string; display_name: string | null }[]).map((u) => ({
          id: u.user_id,
          label: u.display_name ? `${u.display_name} (${u.email})` : u.email,
        }))
      : [];

    return (
      <SupportManager
        tickets={tickets}
        isStaff={kind === "admin"}
        userOrganizations={orgs}
        staffMembers={staffMembers}
        currentUserId={currentUserId}
        notice={notice}
        queryError={ticketsResult.error?.message}
      />
    );
  }

  if (key === "projects" || key === "tasks") {
    const supabase = await createClient();
    const [projectsResult, orgsResult, docsResult, staffResult] = await Promise.all([
      supabase
        .from("tenant_projects")
        .select("*, tasks:tenant_tasks(*)")
        .order("created_at", { ascending: false }),
      kind === "admin"
        ? supabase.from("organizations").select("id, name").eq("status", "active")
        : supabase.from("organization_memberships").select("organization_id, organizations(id, name)").eq("status", "active"),
      supabase
        .from("tenant_documents")
        .select("id, project_id, organization_id, name, file_url, category, created_at")
        .order("created_at", { ascending: false }),
      kind === "admin"
        ? supabase.rpc("list_platform_users")
        : Promise.resolve({ data: null, error: null }),
    ]);

    const rawProjects = (projectsResult.data ?? []) as ProjectRecord[];
    const orgs = (
      kind === "admin"
        ? (orgsResult.data ?? [])
        : ((orgsResult.data ?? []) as { organization_id: string; organizations: { id: string; name: string } | { id: string; name: string }[] }[])
            .map((m) => (Array.isArray(m.organizations) ? m.organizations[0] : m.organizations))
            .filter(Boolean)
    ) as { id: string; name: string }[];

    const userOrgIds = new Set(orgs.map((o) => o.id));
    const filteredProjects = kind === "admin"
      ? rawProjects
      : rawProjects.filter((p) => userOrgIds.has(p.organization_id));

    // Server-side redaction of internal staff notes before sending records to Client Portal
    const projects: ProjectRecord[] = kind === "admin"
      ? filteredProjects
      : filteredProjects.map((p) => ({
          ...p,
          description: redactInternalNotesForClient(p.description),
          tasks: (p.tasks ?? []).map((t) => ({
            ...t,
            description: redactInternalNotesForClient(t.description),
          })),
        }));

    const rawDocs = (docsResult.data ?? []) as ProjectDeliverableSummary[];
    const documents = kind === "admin"
      ? rawDocs
      : rawDocs.filter((d) => userOrgIds.has(d.organization_id));

    const staffMembers = kind === "admin" && Array.isArray(staffResult.data)
      ? (staffResult.data as { user_id: string; email: string; display_name: string | null }[]).map((u) => ({
          id: u.user_id,
          label: u.display_name ? `${u.display_name} (${u.email})` : u.email,
        }))
      : [];

    return (
      <ProjectManager
        projects={projects}
        isStaff={kind === "admin"}
        userOrganizations={orgs}
        staffMembers={staffMembers}
        documents={documents}
        currentMode={key === "tasks" ? "tasks" : "projects"}
        notice={notice}
        queryError={projectsResult.error?.message}
      />
    );
  }

  if (key === "files") {
    const supabase = await createClient();
    const [documentsResult, orgsResult, projectsResult] = await Promise.all([
      supabase
        .from("tenant_documents")
        .select("*")
        .order("created_at", { ascending: false }),
      kind === "admin"
        ? supabase.from("organizations").select("id, name").eq("status", "active")
        : supabase.from("organization_memberships").select("organization_id, organizations(id, name)").eq("status", "active"),
      supabase
        .from("tenant_projects")
        .select("id, organization_id, name")
        .order("created_at", { ascending: false }),
    ]);

    const rawDocuments = (documentsResult.data ?? []) as DocumentRecord[];
    const orgs = (
      kind === "admin"
        ? (orgsResult.data ?? [])
        : ((orgsResult.data ?? []) as { organization_id: string; organizations: { id: string; name: string } | { id: string; name: string }[] }[])
            .map((m) => (Array.isArray(m.organizations) ? m.organizations[0] : m.organizations))
            .filter(Boolean)
    ) as { id: string; name: string }[];

    const userOrgIds = new Set(orgs.map((o) => o.id));
    const documents = kind === "admin"
      ? rawDocuments
      : rawDocuments.filter((d) => userOrgIds.has(d.organization_id));

    const rawProjects = (projectsResult.data ?? []) as { id: string; organization_id: string; name: string }[];
    const projects = kind === "admin"
      ? rawProjects
      : rawProjects.filter((p) => userOrgIds.has(p.organization_id));

    return (
      <DocumentManager
        documents={documents}
        isStaff={kind === "admin"}
        userOrganizations={orgs}
        projects={projects}
        notice={notice}
        queryError={documentsResult.error?.message}
      />
    );
  }

  if ((kind === "admin" && key === "billing") || (kind === "portal" && key === "invoices")) {
    const supabase = await createClient();
    const [invoicesResult, orgsResult, projectsResult] = await Promise.all([
      supabase
        .from("tenant_invoices")
        .select("*")
        .order("created_at", { ascending: false }),
      kind === "admin"
        ? supabase.from("organizations").select("id, name").eq("status", "active")
        : supabase.from("organization_memberships").select("organization_id, organizations(id, name)").eq("status", "active"),
      supabase
        .from("tenant_projects")
        .select("id, organization_id, name")
        .order("created_at", { ascending: false }),
    ]);

    const rawInvoices = (invoicesResult.data ?? []) as InvoiceRecord[];
    const orgs = (
      kind === "admin"
        ? (orgsResult.data ?? [])
        : ((orgsResult.data ?? []) as { organization_id: string; organizations: { id: string; name: string } | { id: string; name: string }[] }[])
            .map((m) => (Array.isArray(m.organizations) ? m.organizations[0] : m.organizations))
            .filter(Boolean)
    ) as { id: string; name: string }[];

    // Tenant Isolation Defense-in-Depth:
    // Only permit viewing invoices belonging to confirmed active user memberships
    const userOrgIds = new Set(orgs.map((o) => o.id));
    const invoices = kind === "admin"
      ? rawInvoices
      : rawInvoices.filter((inv) => userOrgIds.has(inv.organization_id));

    const rawProjects = (projectsResult.data ?? []) as { id: string; organization_id: string; name: string }[];
    const projects = kind === "admin"
      ? rawProjects
      : rawProjects.filter((p) => userOrgIds.has(p.organization_id));

    return (
      <BillingManager
        invoices={invoices}
        isStaff={kind === "admin"}
        userOrganizations={orgs}
        projects={projects}
        notice={notice}
        queryError={invoicesResult.error?.message}
      />
    );
  }

  return (
    <section className="module-hold">
      <div>
        <strong>{page.status}</strong>
        <p>{page.description} This module is protected by Zero-Trust role boundaries.</p>
        {key === "overview" && (
          <nav className="workspace-shortcuts">
            {(kind === "admin"
              ? [["Leads", "/admin/leads"], ["Organizations", "/admin/clients"]]
              : [["Projects", "/portal/projects"], ["Tasks", "/portal/tasks"], ["Files", "/portal/files"]]
            ).map(([label, href]) => (
              <Link className="button button-secondary" href={href} key={href}>{label}</Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}

async function Dashboard({ roles }: { roles: string[] }) {
  const isSuperOrPlatformAdmin = roles.some(
    (role) => role === "super_admin" || role === "platform_admin",
  );
  const isSupportStaff = roles.includes("support_staff");
  const isDeveloper = roles.includes("developer");

  const supabase = await createClient();

  const [
    leadsRes,
    orgsRes,
    projectsRes,
    tasksRes,
    invoicesRes,
    ticketsRes,
    auditEventsRes,
  ] = await Promise.all([
    isSuperOrPlatformAdmin
      ? supabase
          .from("platform_sales_leads")
          .select("id, status, capability_needed, created_at")
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    isSuperOrPlatformAdmin
      ? supabase
          .from("organizations")
          .select("id, name, status, created_at")
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    isSuperOrPlatformAdmin || isDeveloper
      ? supabase
          .from("tenant_projects")
          .select("id, name, status, progress_pct, target_date, created_at")
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    isSuperOrPlatformAdmin
      ? supabase
          .from("tenant_tasks")
          .select("id, status, priority, due_date")
      : Promise.resolve({ data: [] }),
    isSuperOrPlatformAdmin
      ? supabase
          .from("tenant_invoices")
          .select("id, invoice_number, amount_cents, status, due_date")
      : Promise.resolve({ data: [] }),
    isSuperOrPlatformAdmin || isSupportStaff
      ? supabase
          .from("support_tickets")
          .select("id, subject, priority, status, created_at")
          .order("created_at", { ascending: false })
      : Promise.resolve({ data: [] }),
    isSuperOrPlatformAdmin
      ? supabase
          .from("audit_events")
          .select("id, action, entity_type, created_at")
          .order("created_at", { ascending: false })
          .limit(6)
      : Promise.resolve({ data: [] }),
  ]);

  return (
    <ExecutiveCommandCenter
      roles={roles}
      leads={(leadsRes.data ?? []) as ExecutiveLead[]}
      organizations={(orgsRes.data ?? []) as ExecutiveOrg[]}
      projects={(projectsRes.data ?? []) as ExecutiveProject[]}
      tasks={(tasksRes.data ?? []) as ExecutiveTask[]}
      invoices={(invoicesRes.data ?? []) as ExecutiveInvoice[]}
      tickets={(ticketsRes.data ?? []) as ExecutiveTicket[]}
      auditEvents={(auditEventsRes.data ?? []) as ExecutiveAuditEvent[]}
    />
  );
}

function Notice({ state }: { state: string }) {
  const copy: Record<string, string> = {
    created: "Record created.",
    updated: "Changes saved.",
    deleted: "Record permanently removed.",
    converted: "Lead converted to Client Organization. Delivery Handover Project initialized.",
    invited: "Client portal invitation dispatched and recorded in audit log.",
    smtp_pending: "Client organization & project created. Portal invitation recorded in pending state (email delivery will complete upon custom email provider configuration).",
    invalid: "Please check the submitted fields and try again.",
    save: "The database rejected this change. Check the current role, MFA level, and field values.",
    not_found: "Requested record could not be found.",
  };
  const isAlert = state === "invalid" || state === "save" || state === "not_found";
  return (
    <p className={isAlert ? "module-alert" : "module-success"} role="status">
      {copy[state] ?? "Request completed."}
    </p>
  );
}

function ConnectionError({ title, description }: { title: string; description: string }) {
  return <section className="module-hold" role="alert"><div><strong>{title}</strong><p>{description} No sample records are shown.</p></div></section>;
}
