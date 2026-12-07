import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { mapSiteHeroSettingToConfig } from "@/lib/cms-public-snapshot";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminApiContext } from "@/lib/supabase/api-auth";
import { initialVerificationRecords } from "@/data/companyInitialData";
import type {
  AuditLogItem,
  BillingInvoice,
  BlogArticle,
  CaseStudyItem,
  ClientAccount,
  CompanyServiceItem,
  FaqItem,
  FileAsset,
  HeroSlide,
  IndustryItem,
  LeadItem,
  NotificationItem,
  ProcessStepItem,
  ProjectItem,
  SupportTicket,
  TaskItem,
  TechStackItem,
  UserRole,
  VerificationRecord,
} from "@/types/company";

export const dynamic = "force-dynamic";

function isUuid(val: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);
}

function slugify(input: string, fallbackPrefix = "item"): string {
  const base = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  const suffix = Math.random().toString(36).slice(2, 7);
  return base ? `${base}-${suffix}` : `${fallbackPrefix}-${Date.now().toString(36)}`;
}

function formatShortDate(iso?: string | null): string {
  if (!iso) return new Date().toLocaleDateString("en-US");
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleDateString("en-US");
}

function formatDateTime(iso?: string | null): string {
  if (!iso) return new Date().toLocaleString("en-US");
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString("en-US");
}

function formatBytes(bytes?: number | null): string {
  if (!bytes || bytes <= 0) return "0 KB";
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

const LEAD_STAGE_TO_UI: Record<string, LeadItem["status"]> = {
  new: "New",
  contacted: "Contacted",
  qualified: "Proposal Sent",
  converted: "Won",
  closed: "Archived",
};

const LEAD_UI_TO_STAGE: Record<string, "new" | "contacted" | "qualified" | "converted" | "closed"> = {
  New: "new",
  Contacted: "contacted",
  "Proposal Sent": "qualified",
  Won: "converted",
  Archived: "closed",
};

function parseLeadMeta(rawMessage: string | null): {
  serviceInterested: string;
  budgetRange: string;
  timeline: string;
  phone: string;
  cleanMessage: string;
} {
  const msg = rawMessage ?? "";
  const extract = (key: string, fallback: string) => {
    const match = msg.match(new RegExp(`\\[${key}:\\s*([^\\]]+)\\]`));
    return match?.[1]?.trim() || fallback;
  };
  const cleanMessage = msg.replace(/^(?:\[[A-Za-z]+:\s*[^\]]*\]\s*)+/g, "").trim();
  return {
    serviceInterested: extract("Service", "Platform Engineering"),
    budgetRange: extract("Budget", "Flexible"),
    timeline: extract("Timeline", "Immediate"),
    phone: extract("Phone", "Not provided"),
    cleanMessage: cleanMessage || msg,
  };
}

function parseTagMeta(raw: string | null, key: string, fallback = ""): string {
  if (!raw) return fallback;
  const match = raw.match(new RegExp(`\\[${key}:\\s*([^\\]]+)\\]`));
  return match?.[1]?.trim() || fallback;
}

const PROJECT_DB_TO_UI: Record<string, ProjectItem["status"]> = {
  planning: "PLANNING",
  in_progress: "IN_PROGRESS",
  in_review: "IN_PROGRESS",
  on_hold: "PLANNING",
  completed: "COMPLETED",
};

const PROJECT_UI_TO_DB: Record<string, "planning" | "in_progress" | "completed"> = {
  PLANNING: "planning",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
};

const TASK_DB_TO_UI_STATUS: Record<string, TaskItem["status"]> = {
  todo: "TODO",
  in_progress: "IN_PROGRESS",
  review: "IN_PROGRESS",
  done: "DONE",
};

const TASK_UI_TO_DB_STATUS: Record<string, "todo" | "in_progress" | "done"> = {
  TODO: "todo",
  IN_PROGRESS: "in_progress",
  DONE: "done",
};

const TASK_DB_TO_UI_PRIORITY: Record<string, TaskItem["priority"]> = {
  low: "LOW",
  medium: "MEDIUM",
  high: "HIGH",
  urgent: "HIGH",
};

const TASK_UI_TO_DB_PRIORITY: Record<string, "low" | "medium" | "high"> = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
};

const INVOICE_DB_TO_UI: Record<string, BillingInvoice["status"]> = {
  paid: "Paid",
  overdue: "Overdue",
  draft: "Pending",
  sent: "Pending",
  void: "Pending",
};

const INVOICE_UI_TO_DB: Record<string, "paid" | "overdue" | "sent"> = {
  Paid: "paid",
  Overdue: "overdue",
  Pending: "sent",
};

const TICKET_DB_TO_UI_STATUS: Record<string, SupportTicket["status"]> = {
  new: "Open",
  in_progress: "In Progress",
  waiting_on_client: "In Progress",
  resolved: "Resolved",
  closed: "Resolved",
};

const TICKET_UI_TO_DB_STATUS: Record<string, "new" | "in_progress" | "resolved"> = {
  Open: "new",
  "In Progress": "in_progress",
  Resolved: "resolved",
};

const TICKET_DB_TO_UI_PRIORITY: Record<string, SupportTicket["priority"]> = {
  urgent: "P1 - Critical",
  high: "P2 - High",
  medium: "P3 - Standard",
  low: "P3 - Standard",
};

const TICKET_UI_TO_DB_PRIORITY: Record<string, "urgent" | "high" | "medium"> = {
  "P1 - Critical": "urgent",
  "P2 - High": "high",
  "P3 - Standard": "medium",
};

const NOTIF_DB_TO_UI_TYPE: Record<string, NotificationItem["type"]> = {
  system: "SYSTEM",
  project: "PROJECT",
  billing: "BILLING",
  ticket: "SUPPORT",
  security: "SECURITY",
};

export interface WorkspaceTelemetry {
  dbLatencyMs: number;
  measuredAt: string;
  activeClientsCount: number;
  activeProjectsCount: number;
  avgProjectProgress: number;
  taskCompletionRate: number;
  totalRevenueCollected: number;
  pendingRevenue: number;
  supportSlaPct: number | null;
  avgTicketResolutionHours: number | null;
  criticalOpenTicketsCount: number;
  publishedBlogCount: number;
  publishedPortfolioCount: number;
  publishedServicesCount: number;
  totalFilesCount: number;
  totalAuditEventsCount: number;
  superAdminEmail: string;
}

async function fetchFullWorkspaceData(actorUserId: string) {
  const started = performance.now();
  const adminClient = createAdminClient();

  const [
    leadsRes,
    orgsRes,
    membershipsRes,
    projectsRes,
    tasksRes,
    invoicesRes,
    ticketsRes,
    notificationsRes,
    docsRes,
    mediaRes,
    postsRes,
    caseStudiesRes,
    servicesRes,
    slidesRes,
    techStackRes,
    auditRes,
    superAdminRes,
    profilesRes,
    authUsersRes,
    siteSettingsRes,
    cmsPagesRes,
    processStepsRes,
    faqsRes,
    industriesRes,
  ] = await Promise.all([
    adminClient.from("platform_sales_leads").select("*").order("created_at", { ascending: false }),
    adminClient.from("organizations").select("*").neq("status", "deleted").order("created_at", { ascending: false }),
    adminClient.from("organization_memberships").select("organization_id, user_id, status").eq("status", "active"),
    adminClient.from("tenant_projects").select("*").order("created_at", { ascending: false }),
    adminClient.from("tenant_tasks").select("*").order("created_at", { ascending: false }),
    adminClient.from("tenant_invoices").select("*").order("created_at", { ascending: false }),
    adminClient.from("support_tickets").select("*").order("created_at", { ascending: false }),
    adminClient
      .from("user_notifications")
      .select("*")
      .eq("user_id", actorUserId)
      .order("created_at", { ascending: false })
      .limit(100),
    adminClient.from("tenant_documents").select("*").order("created_at", { ascending: false }),
    adminClient.from("cms_media").select("*").eq("is_archived", false).order("created_at", { ascending: false }),
    adminClient.from("cms_posts").select("*").order("created_at", { ascending: false }),
    adminClient.from("cms_case_studies").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
    adminClient.from("cms_services").select("*").order("sort_order", { ascending: true }),
    adminClient.from("cms_hero_slides").select("*").order("sort_order", { ascending: true }),
    adminClient.from("cms_tech_stack").select("*").order("sort_order", { ascending: true }),
    adminClient.from("audit_events").select("*").order("occurred_at", { ascending: false }).limit(100),
    adminClient.from("platform_super_admin_designation").select("user_id").eq("slot", 1).maybeSingle(),
    adminClient.from("profiles").select("id, display_name"),
    adminClient.auth.admin.listUsers({ page: 1, perPage: 500 }),
    adminClient.from("cms_site_settings").select("key, value"),
    adminClient.from("cms_pages").select("slug, content, updated_at"),
    adminClient.from("cms_process_steps").select("*").order("sort_order", { ascending: true }),
    adminClient.from("cms_faqs").select("*").order("sort_order", { ascending: true }),
    adminClient.from("cms_industries").select("*").order("sort_order", { ascending: true }),
  ]);

  const dbLatencyMs = Math.round((performance.now() - started) * 100) / 100;

  const userEmailById = new Map<string, string>();
  const userNameById = new Map<string, string>();
  for (const u of authUsersRes.data?.users ?? []) {
    if (u.id && u.email) userEmailById.set(u.id, u.email.toLowerCase());
  }
  for (const p of profilesRes.data ?? []) {
    if (p.id && p.display_name) userNameById.set(p.id, p.display_name);
  }

  const superAdminId = superAdminRes.data?.user_id as string | undefined;
  const superAdminEmail = superAdminId ? userEmailById.get(superAdminId) ?? "" : "";

  const orgById = new Map<string, { id: string; name: string; status: string; created_at: string; created_by?: string }>();
  for (const o of orgsRes.data ?? []) {
    orgById.set(o.id, o);
  }

  // Client contact hints stored safely inside audit_events details if no membership email exists
  const orgContactMeta = new Map<string, { contactName?: string; contactEmail?: string; contractValue?: string }>();
  for (const ev of auditRes.data ?? []) {
    if (ev.target_type === "organizations" && ev.target_id && ev.details && typeof ev.details === "object") {
      const details = ev.details as Record<string, unknown>;
      if (!orgContactMeta.has(ev.target_id)) {
        orgContactMeta.set(ev.target_id, {
          contactName: typeof details.contact_name === "string" ? details.contact_name : undefined,
          contactEmail: typeof details.contact_email === "string" ? details.contact_email : undefined,
          contractValue: typeof details.contract_value === "string" ? details.contract_value : undefined,
        });
      }
    }
  }

  const leads: LeadItem[] = (leadsRes.data ?? []).map((row) => {
    const meta = parseLeadMeta(row.message);
    return {
      id: row.id,
      clientName: row.contact_name || "Unknown",
      email: row.email || "",
      phone: meta.phone,
      company: row.company_name || "Independent",
      serviceInterested: meta.serviceInterested,
      budgetRange: meta.budgetRange,
      timeline: meta.timeline,
      message: meta.cleanMessage,
      status: LEAD_STAGE_TO_UI[row.stage] ?? "New",
      submittedAt: formatDateTime(row.created_at),
      emailDispatched: true,
    };
  });

  const projectsById = new Map<string, { id: string; name: string; organization_id: string }>();
  for (const p of projectsRes.data ?? []) {
    projectsById.set(p.id, p);
  }

  const projects: ProjectItem[] = (projectsRes.data ?? []).map((row) => {
    const orgName = orgById.get(row.organization_id)?.name ?? "Client Organization";
    const clientEmail = parseTagMeta(row.description, "ClientEmail", "");
    const budget = parseTagMeta(row.description, "Budget", "Custom SLA");
    const stackRaw = parseTagMeta(row.description, "Stack", "");
    return {
      id: row.id,
      name: row.name,
      clientOrg: orgName,
      clientEmail,
      status: PROJECT_DB_TO_UI[row.status] ?? "PLANNING",
      progress: Number(row.progress_pct ?? 0),
      targetDate: row.target_date ? formatShortDate(row.target_date) : "TBD",
      techStack: stackRaw ? stackRaw.split(",").map((s) => s.trim()).filter(Boolean) : ["Next.js", "Supabase"],
      budget,
    };
  });

  const clients: ClientAccount[] = (orgsRes.data ?? []).map((org) => {
    const orgProjects = (projectsRes.data ?? []).filter((p) => p.organization_id === org.id);
    const activeCount = orgProjects.filter((p) => p.status !== "completed").length;
    const paidCents = (invoicesRes.data ?? [])
      .filter((inv) => inv.organization_id === org.id && inv.status === "paid")
      .reduce((sum, inv) => sum + Number(inv.amount_cents ?? 0), 0);

    const member = (membershipsRes.data ?? []).find((m) => m.organization_id === org.id);
    const memberEmail = member?.user_id ? userEmailById.get(member.user_id) : undefined;
    const memberName = member?.user_id ? userNameById.get(member.user_id) : undefined;
    const meta = orgContactMeta.get(org.id);

    const billedLabel =
      paidCents > 0
        ? `$${Math.round(paidCents / 100).toLocaleString("en-US")}`
        : meta?.contractValue || "$0";

    return {
      id: org.id,
      name: org.name,
      contactName: memberName || meta?.contactName || "Primary Contact",
      contactEmail: memberEmail || meta?.contactEmail || "Unassigned",
      status: org.status === "active" ? "Verified" : "Onboarding",
      activeProjectsCount: activeCount || orgProjects.length,
      totalBilled: billedLabel,
      joinedDate: formatShortDate(org.created_at),
    };
  });

  const tasks: TaskItem[] = (tasksRes.data ?? []).map((row) => {
    const projectName = projectsById.get(row.project_id)?.name ?? "Workspace Project";
    const assigneeName =
      (row.assigned_to && (userNameById.get(row.assigned_to) || userEmailById.get(row.assigned_to))) ||
      parseTagMeta(row.description, "Assignee", "Unassigned");
    return {
      id: row.id,
      title: row.title,
      assignee: assigneeName,
      priority: TASK_DB_TO_UI_PRIORITY[row.priority] ?? "MEDIUM",
      status: TASK_DB_TO_UI_STATUS[row.status] ?? "TODO",
      project: projectName,
      dueDate: row.due_date ? formatShortDate(row.due_date) : "TBD",
    };
  });

  const invoices: BillingInvoice[] = (invoicesRes.data ?? []).map((row) => {
    const clientName = orgById.get(row.organization_id)?.name ?? "Client Organization";
    const firstItem = Array.isArray(row.items) && row.items.length > 0 ? row.items[0] : null;
    const service =
      (firstItem && typeof firstItem.description === "string" && firstItem.description) ||
      row.notes ||
      "Engineering Services";
    return {
      id: row.id,
      invoiceNumber: row.invoice_number,
      clientName,
      amount: Math.round(Number(row.amount_cents ?? 0) / 100),
      status: INVOICE_DB_TO_UI[row.status] ?? "Pending",
      date: formatShortDate(row.created_at),
      service,
    };
  });

  const supportTickets: SupportTicket[] = (ticketsRes.data ?? []).map((row) => {
    const clientOrg =
      (row.organization_id && orgById.get(row.organization_id)?.name) || "Client Workspace";
    const clientEmail =
      (row.customer_id && userEmailById.get(row.customer_id)) || "Verified User";
    return {
      id: row.id,
      ticketCode: row.ticket_number,
      clientOrg,
      clientEmail,
      subject: row.title,
      status: TICKET_DB_TO_UI_STATUS[row.status] ?? "Open",
      priority: TICKET_DB_TO_UI_PRIORITY[row.priority] ?? "P3 - Standard",
      createdAt: formatShortDate(row.created_at),
    };
  });

  const notifications: NotificationItem[] = (notificationsRes.data ?? []).map((row) => ({
    id: row.id,
    type: NOTIF_DB_TO_UI_TYPE[row.type] ?? "SYSTEM",
    title: row.title,
    description: row.message,
    timestamp: formatDateTime(row.created_at),
    isRead: Boolean(row.is_read),
    actionTab:
      row.type === "billing"
        ? "billing"
        : row.type === "project"
          ? "projects"
          : row.type === "ticket"
            ? "support"
            : row.type === "security"
              ? "roles"
              : "overview",
  }));

  const docAssets: FileAsset[] = (docsRes.data ?? []).map((row) => ({
    id: `doc:${row.id}`,
    name: row.name,
    size: formatBytes(row.file_size_bytes),
    type: row.file_type || "application/octet-stream",
    uploadedAt: formatShortDate(row.created_at),
    sha256: row.file_url || row.id,
  }));

  const mediaAssets: FileAsset[] = (mediaRes.data ?? []).map((row) => ({
    id: `media:${row.id}`,
    name: row.file_name,
    size: formatBytes(row.file_size_bytes),
    type: row.mime_type || "application/octet-stream",
    uploadedAt: formatShortDate(row.created_at),
    sha256: row.storage_path || row.id,
  }));

  const files: FileAsset[] = [...mediaAssets, ...docAssets];

  const blogArticles: BlogArticle[] = (postsRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    category: Array.isArray(row.tags) && row.tags[0] ? row.tags[0] : "System Architecture",
    readTime: row.reading_time || "5 min read",
    date: formatShortDate(row.published_at || row.created_at),
    author: row.author_name || "TheCodexThrill Engineering",
    published: row.status === "published",
  }));

  const caseStudies: CaseStudyItem[] = (caseStudiesRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    client: row.client_name,
    industry: row.industry,
    projectType: (["Web Platform", "Mobile App", "SaaS Platform", "AI Agent System", "E-Commerce"].includes(row.category)
      ? row.category
      : "Web Platform") as CaseStudyItem["projectType"],
    imageUrl: row.cover_image_url || undefined,
    liveUrl: row.external_url || undefined,
    summary: row.summary,
    impactMetric1: Array.isArray(row.results) && row.results[0] ? row.results[0].split(":")[0]?.trim() || "100%" : "100%",
    impactLabel1: Array.isArray(row.results) && row.results[0] ? row.results[0].split(":")[1]?.trim() || "Verified Delivery" : "Verified Delivery",
    impactMetric2: Array.isArray(row.results) && row.results[1] ? row.results[1].split(":")[0]?.trim() || "SLA" : "SLA",
    impactLabel2: Array.isArray(row.results) && row.results[1] ? row.results[1].split(":")[1]?.trim() || "Uptime" : "Uptime",
    techStack: Array.isArray(row.technologies) ? row.technologies : [],
    challenge: row.challenge,
    solution: row.solution,
    isFeatured: Boolean(row.featured),
  }));

  const services: CompanyServiceItem[] =
    servicesRes.data && servicesRes.data.length > 0
      ? servicesRes.data.map((row) => ({
          id: row.id,
          title: row.title,
          slug: row.slug,
          icon: row.icon_name || "Code2",
          category: "Enterprise Engineering",
          shortDesc: row.short_description,
          fullDesc: row.full_description,
          features: Array.isArray(row.features) ? row.features : [],
          techStack: [],
          startingPrice: row.pricing_overview || "$10,000+",
          turnaroundTime: "4-8 Weeks",
          isPopular: Number(row.sort_order ?? 0) === 0,
        }))
      : (() => {
          const pagesServicesRow = (cmsPagesRes.data ?? []).find((p) => p.slug === "services");
          if (!pagesServicesRow) return [];
          try {
            const parsed =
              typeof pagesServicesRow.content === "string"
                ? JSON.parse(pagesServicesRow.content)
                : pagesServicesRow.content;
            return Array.isArray(parsed) ? (parsed as CompanyServiceItem[]) : [];
          } catch {
            return [];
          }
        })();

  const heroSlides: HeroSlide[] = (slidesRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    subtitle: row.tagline || row.label,
    status: (row.status === "draft" || row.status === "archived" ? row.status : "published") as HeroSlide["status"],
    order: Number(row.sort_order ?? 0),
    mediaUrl: row.image_url,
  }));

  const techStack: TechStackItem[] = (techStackRes.data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    category: (["Frontend", "Backend", "Mobile", "AI / Agents", "Cloud & DevOps", "Database"].includes(row.category)
      ? row.category
      : "Backend") as TechStackItem["category"],
    icon: row.icon_name || "Code2",
    level: row.role || "Production",
    featuredInHero: row.status === "published",
  }));

  const processSteps: ProcessStepItem[] = (processStepsRes.data ?? []).map((row, idx) => ({
    id: row.id,
    stepNumber: row.step_number || String(idx + 1).padStart(2, "0"),
    phaseName: row.phase_name || `Stage ${String(idx + 1).padStart(2, "0")}`,
    name: row.name,
    duration: row.duration || "Week 1",
    iconName: row.icon_name || "Compass",
    summary: row.summary,
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    qualityGate: row.quality_gate || "Verified Sign-Off",
    status: (row.status === "draft" || row.status === "review" || row.status === "archived"
      ? row.status
      : "published") as ProcessStepItem["status"],
    order: Number(row.sort_order ?? idx + 1),
  }));

  const faqs: FaqItem[] = (faqsRes.data ?? []).map((row, idx) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
    category: row.category || "General",
    status: (row.status === "draft" || row.status === "review" || row.status === "archived"
      ? row.status
      : "published") as FaqItem["status"],
    order: Number(row.sort_order ?? idx + 1),
  }));

  const industries: IndustryItem[] = (industriesRes.data ?? []).map((row, idx) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    accent: row.accent,
    iconName: row.icon_name || "Landmark",
    challenge: row.challenge,
    solution: row.solution,
    complianceTags: Array.isArray(row.compliance_tags) ? row.compliance_tags : [],
    metrics: row.metrics || "",
    status: (row.status === "draft" || row.status === "review" || row.status === "archived"
      ? row.status
      : "published") as IndustryItem["status"],
    order: Number(row.sort_order ?? idx + 1),
  }));

  const auditLogs: AuditLogItem[] = (auditRes.data ?? []).map((row) => {
    const actorEmail =
      (row.actor_user_id && userEmailById.get(row.actor_user_id)) || "system@thecodexthrill.com";
    const actorRole: UserRole =
      row.actor_user_id && row.actor_user_id === superAdminId ? "Super Admin" : "Platform Admin";
    return {
      id: row.id,
      action: row.action,
      actorEmail,
      actorRole,
      timestamp: formatDateTime(row.occurred_at),
      ipAddress: row.scope === "organization" ? "Org RLS" : "Supabase RLS",
      details: `${row.target_type}${row.target_id ? ` (${row.target_id})` : ""} · ${JSON.stringify(row.details ?? {})}`,
    };
  });

  // Dynamic CMS modules stored in cms_pages / cms_site_settings
  const cmsModules: Record<string, unknown> = {};
  for (const page of cmsPagesRes.data ?? []) {
    try {
      cmsModules[page.slug] =
        typeof page.content === "string" ? JSON.parse(page.content) : page.content;
    } catch {
      cmsModules[page.slug] = page.content;
    }
  }
  const siteSettingsMap: Record<string, Record<string, unknown>> = {};
  for (const setting of siteSettingsRes.data ?? []) {
    if (setting.key && setting.value && typeof setting.value === "object") {
      siteSettingsMap[setting.key] = setting.value as Record<string, unknown>;
    }
  }
  if (siteSettingsMap["hero_content"] || cmsModules["hero"]) {
    cmsModules["hero"] = mapSiteHeroSettingToConfig(siteSettingsMap["hero_content"], cmsModules["hero"]);
  }

  // Real calculated telemetry (zero hardcoded SLA/latency numbers)
  const resolvedTickets = (ticketsRes.data ?? []).filter(
    (t) => t.status === "resolved" || t.status === "closed",
  );
  const resolutionDurationsHrs = resolvedTickets
    .map((t) => {
      if (!t.resolved_at || !t.created_at) return null;
      const diffMs = new Date(t.resolved_at).getTime() - new Date(t.created_at).getTime();
      return diffMs >= 0 ? diffMs / (1000 * 60 * 60) : null;
    })
    .filter((v): v is number => v !== null);

  const avgTicketResolutionHours =
    resolutionDurationsHrs.length > 0
      ? Math.round((resolutionDurationsHrs.reduce((a, b) => a + b, 0) / resolutionDurationsHrs.length) * 10) / 10
      : null;

  const avgProjectProgress =
    projects.length > 0
      ? Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)
      : 0;

  const completedTasks = tasks.filter((t) => t.status === "DONE").length;
  const taskCompletionRate =
    tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const totalRevenueCollected = invoices
    .filter((i) => i.status === "Paid")
    .reduce((sum, i) => sum + i.amount, 0);
  const pendingRevenue = invoices
    .filter((i) => i.status !== "Paid")
    .reduce((sum, i) => sum + i.amount, 0);

  const telemetry: WorkspaceTelemetry = {
    dbLatencyMs,
    measuredAt: new Date().toISOString(),
    activeClientsCount: clients.filter((c) => c.status === "Verified").length,
    activeProjectsCount: projects.filter((p) => p.status === "IN_PROGRESS").length,
    avgProjectProgress,
    taskCompletionRate,
    totalRevenueCollected,
    pendingRevenue,
    supportSlaPct:
      supportTickets.length > 0
        ? Math.round((resolvedTickets.length / supportTickets.length) * 1000) / 10
        : null,
    avgTicketResolutionHours,
    criticalOpenTicketsCount: supportTickets.filter(
      (t) => t.priority === "P1 - Critical" && t.status !== "Resolved",
    ).length,
    publishedBlogCount: blogArticles.filter((b) => b.published).length,
    publishedPortfolioCount: caseStudies.length,
    publishedServicesCount: services.length,
    totalFilesCount: files.length,
    totalAuditEventsCount: auditLogs.length,
    superAdminEmail,
  };

  const verifications: VerificationRecord[] = Array.isArray(cmsModules["verifications"])
    ? (cmsModules["verifications"] as VerificationRecord[])
    : initialVerificationRecords;

  return {
    leads,
    clients,
    projects,
    tasks,
    invoices,
    supportTickets,
    notifications,
    files,
    blogArticles,
    caseStudies,
    services,
    heroSlides,
    techStack,
    processSteps,
    faqs,
    industries,
    verifications,
    auditLogs,
    cmsModules,
    siteSettingsMap,
    telemetry,
  };
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const pingOnly = searchParams.get("ping") === "1";

  const auth = await requireAdminApiContext({ requireAal2: true });
  if (!auth.ok) return auth.response;

  try {
    if (pingOnly) {
      const started = performance.now();
      const adminClient = createAdminClient();
      const { error } = await adminClient
        .from("platform_super_admin_designation")
        .select("slot", { head: true, count: "exact" })
        .eq("slot", 1);
      const latencyMs = Math.round((performance.now() - started) * 100) / 100;
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      return NextResponse.json(
        { ok: true, latencyMs, checkedAt: new Date().toISOString() },
        { headers: { "cache-control": "no-store" } },
      );
    }

    const data = await fetchFullWorkspaceData(auth.ctx.user.id);
    return NextResponse.json(data, { headers: { "cache-control": "no-store" } });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to load admin workspace.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

const mutationSchema = z.object({
  action: z.string().min(1).max(80),
  payload: z.record(z.string(), z.unknown()).default({}),
});

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = mutationSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid mutation payload." },
      { status: 400 },
    );
  }

  const { action, payload } = parsed.data;
  const isPersonalNotificationAction =
    action === "notification.markRead" || action === "notification.markAllRead";

  const auth = await requireAdminApiContext({
    requireSuperAdmin: !isPersonalNotificationAction,
    requireAal2: !isPersonalNotificationAction,
  });
  if (!auth.ok) return auth.response;

  const adminClient = createAdminClient();
  const actorId = auth.ctx.user.id;

  const writeAudit = async (
    eventAction: string,
    targetType: string,
    targetId: string | null,
    details: Record<string, unknown> = {},
  ) => {
    await adminClient.from("audit_events").insert({
      actor_user_id: actorId,
      scope: "platform",
      action: eventAction,
      target_type: targetType,
      target_id: targetId,
      details,
    });
  };

  try {
    switch (action) {
      // ---------------------- NOTIFICATIONS ----------------------
      case "notification.markRead": {
        const id = String(payload.id || "");
        await adminClient
          .from("user_notifications")
          .update({ is_read: true })
          .eq("id", id)
          .eq("user_id", actorId);
        break;
      }
      case "notification.markAllRead": {
        await adminClient
          .from("user_notifications")
          .update({ is_read: true })
          .eq("user_id", actorId)
          .eq("is_read", false);
        break;
      }
      case "notification.delete": {
        const id = String(payload.id || "");
        await adminClient
          .from("user_notifications")
          .delete()
          .eq("id", id)
          .eq("user_id", actorId);
        break;
      }
      case "notification.clearAll": {
        await adminClient.from("user_notifications").delete().eq("user_id", actorId);
        break;
      }

      // ------------------------- LEADS -------------------------
      case "lead.create": {
        const clientName = String(payload.clientName || "").trim();
        const email = String(payload.email || "").trim().toLowerCase();
        if (!clientName || !email) {
          return NextResponse.json({ error: "Lead name and email are required." }, { status: 400 });
        }
        const meta = `[Service: ${String(payload.serviceInterested || "General Inquiry")}] [Budget: ${String(payload.budgetRange || "Flexible")}] [Timeline: ${String(payload.timeline || "Within 4 Weeks")}] [Phone: ${String(payload.phone || "Not provided")}]`;
        const fullMsg = payload.message ? `${meta}\n${String(payload.message)}` : meta;
        const { data: created, error } = await adminClient
          .from("platform_sales_leads")
          .insert({
            contact_name: clientName,
            email,
            company_name: String(payload.company || "").trim() || null,
            message: fullMsg,
            source: "admin",
            stage: "new",
            created_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("lead.created", "platform_sales_leads", created?.id ?? null, { email });
        break;
      }
      case "lead.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = {};
        if (typeof payload.clientName === "string") updateFields.contact_name = payload.clientName.trim();
        if (typeof payload.email === "string") updateFields.email = payload.email.trim().toLowerCase();
        if (typeof payload.company === "string") updateFields.company_name = payload.company.trim() || null;
        if (typeof payload.status === "string" && LEAD_UI_TO_STAGE[payload.status]) {
          updateFields.stage = LEAD_UI_TO_STAGE[payload.status];
        }
        if (
          typeof payload.message === "string" ||
          typeof payload.serviceInterested === "string" ||
          typeof payload.budgetRange === "string" ||
          typeof payload.timeline === "string" ||
          typeof payload.phone === "string"
        ) {
          const { data: existing } = await adminClient
            .from("platform_sales_leads")
            .select("message")
            .eq("id", id)
            .maybeSingle();
          const prev = parseLeadMeta(existing?.message ?? null);
          const svc = typeof payload.serviceInterested === "string" ? payload.serviceInterested : prev.serviceInterested;
          const bdg = typeof payload.budgetRange === "string" ? payload.budgetRange : prev.budgetRange;
          const tml = typeof payload.timeline === "string" ? payload.timeline : prev.timeline;
          const ph = typeof payload.phone === "string" ? payload.phone : prev.phone;
          const msgBody = typeof payload.message === "string" ? payload.message : prev.cleanMessage;
          updateFields.message = `[Service: ${svc}] [Budget: ${bdg}] [Timeline: ${tml}] [Phone: ${ph}]\n${msgBody}`;
        }
        const { error } = await adminClient.from("platform_sales_leads").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("lead.updated", "platform_sales_leads", id, updateFields);
        break;
      }
      case "lead.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient.from("platform_sales_leads").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("lead.deleted", "platform_sales_leads", id);
        break;
      }

      // ------------------------ CLIENTS ------------------------
      case "client.create": {
        const name = String(payload.name || "").trim();
        if (!name) return NextResponse.json({ error: "Organization name is required." }, { status: 400 });
        const dbStatus = payload.status === "Onboarding" ? "suspended" : "active";
        const { data: created, error } = await adminClient
          .from("organizations")
          .insert({
            name,
            status: dbStatus,
            created_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("organization.created", "organizations", created?.id ?? null, {
          organization_name: name,
          contact_name: payload.contactName || "",
          contact_email: payload.contactEmail || "",
          contract_value: payload.totalBilled || "$0",
        });
        break;
      }
      case "client.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = {};
        if (typeof payload.name === "string" && payload.name.trim()) updateFields.name = payload.name.trim();
        if (typeof payload.status === "string") {
          updateFields.status = payload.status === "Onboarding" ? "suspended" : "active";
        }
        if (Object.keys(updateFields).length > 0) {
          const { error } = await adminClient.from("organizations").update(updateFields).eq("id", id);
          if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        }
        await writeAudit("organization.updated", "organizations", id, {
          contact_name: payload.contactName,
          contact_email: payload.contactEmail,
          contract_value: payload.totalBilled,
        });
        break;
      }
      case "client.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient
          .from("organizations")
          .update({ status: "deleted", deleted_at: new Date().toISOString() })
          .eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("organization.archived", "organizations", id);
        break;
      }

      // ----------------------- PROJECTS -----------------------
      case "project.create": {
        const name = String(payload.name || "").trim();
        const clientOrgName = String(payload.clientOrg || "").trim();
        if (!name || !clientOrgName) {
          return NextResponse.json({ error: "Project name and client organization are required." }, { status: 400 });
        }
        // Resolve or create the organization cleanly
        const { data: matchingOrgs } = await adminClient
          .from("organizations")
          .select("id, name")
          .ilike("name", clientOrgName)
          .neq("status", "deleted")
          .limit(1);
        let organizationId = matchingOrgs?.[0]?.id as string | undefined;
        if (!organizationId) {
          const { data: newOrg, error: orgErr } = await adminClient
            .from("organizations")
            .insert({ name: clientOrgName, status: "active", created_by: actorId })
            .select("id")
            .single();
          if (orgErr || !newOrg) {
            return NextResponse.json({ error: orgErr?.message || "Failed to initialize client organization." }, { status: 400 });
          }
          organizationId = newOrg.id;
        }
        const stack = Array.isArray(payload.techStack) ? payload.techStack.join(", ") : String(payload.techStack || "Next.js, Supabase");
        const desc = `[ClientEmail: ${String(payload.clientEmail || "")}] [Budget: ${String(payload.budget || "Custom")}] [Stack: ${stack}]`;
        const progressPct = Math.max(0, Math.min(100, Number(payload.progress ?? 0)));
        const dbStatus = PROJECT_UI_TO_DB[String(payload.status || "IN_PROGRESS")] || "in_progress";
        const { data: created, error } = await adminClient
          .from("tenant_projects")
          .insert({
            organization_id: organizationId,
            name,
            description: desc,
            status: dbStatus,
            progress_pct: progressPct,
            target_date:
              typeof payload.targetDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(payload.targetDate)
                ? payload.targetDate
                : null,
            created_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("project.created", "tenant_projects", created?.id ?? null, { name, clientOrgName });
        break;
      }
      case "project.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = {};
        if (typeof payload.name === "string" && payload.name.trim()) updateFields.name = payload.name.trim();
        if (typeof payload.progress === "number") {
          updateFields.progress_pct = Math.max(0, Math.min(100, Math.round(payload.progress)));
        }
        if (typeof payload.status === "string" && PROJECT_UI_TO_DB[payload.status]) {
          updateFields.status = PROJECT_UI_TO_DB[payload.status];
        } else if (typeof payload.progress === "number") {
          updateFields.status = payload.progress >= 100 ? "completed" : "in_progress";
        }
        if (typeof payload.budget === "string" || typeof payload.clientEmail === "string" || Array.isArray(payload.techStack)) {
          const { data: existing } = await adminClient.from("tenant_projects").select("description").eq("id", id).maybeSingle();
          const curDesc = existing?.description || "";
          const email = typeof payload.clientEmail === "string" ? payload.clientEmail : parseTagMeta(curDesc, "ClientEmail", "");
          const budget = typeof payload.budget === "string" ? payload.budget : parseTagMeta(curDesc, "Budget", "Custom");
          const stack = Array.isArray(payload.techStack)
            ? payload.techStack.join(", ")
            : parseTagMeta(curDesc, "Stack", "Next.js, Supabase");
          updateFields.description = `[ClientEmail: ${email}] [Budget: ${budget}] [Stack: ${stack}]`;
        }
        const { error } = await adminClient.from("tenant_projects").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("project.updated", "tenant_projects", id, updateFields);
        break;
      }
      case "project.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient.from("tenant_projects").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("project.deleted", "tenant_projects", id);
        break;
      }

      // ------------------------ TASKS ------------------------
      case "task.create": {
        const title = String(payload.title || "").trim();
        const projectName = String(payload.project || "").trim();
        if (!title) return NextResponse.json({ error: "Task title is required." }, { status: 400 });
        let { data: proj } = projectName
          ? await adminClient.from("tenant_projects").select("id, organization_id").ilike("name", projectName).limit(1).maybeSingle()
          : await adminClient.from("tenant_projects").select("id, organization_id").order("created_at", { ascending: false }).limit(1).maybeSingle();
        if (!proj) {
          const { data: fallbackProj } = await adminClient
            .from("tenant_projects")
            .select("id, organization_id")
            .order("created_at", { ascending: false })
            .limit(1)
            .maybeSingle();
          proj = fallbackProj;
        }
        if (!proj) {
          return NextResponse.json(
            { error: "Create an engineering project first before assigning tasks." },
            { status: 400 },
          );
        }
        const { data: created, error } = await adminClient
          .from("tenant_tasks")
          .insert({
            project_id: proj.id,
            organization_id: proj.organization_id,
            title,
            description: `[Assignee: ${String(payload.assignee || "Priyanshu Gautam")}]`,
            status: TASK_UI_TO_DB_STATUS[String(payload.status || "TODO")] || "todo",
            priority: TASK_UI_TO_DB_PRIORITY[String(payload.priority || "MEDIUM")] || "medium",
            due_date:
              typeof payload.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(payload.dueDate)
                ? payload.dueDate
                : null,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("task.created", "tenant_tasks", created?.id ?? null, { title });
        break;
      }
      case "task.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = {};
        if (typeof payload.title === "string" && payload.title.trim()) updateFields.title = payload.title.trim();
        if (typeof payload.status === "string" && TASK_UI_TO_DB_STATUS[payload.status]) {
          updateFields.status = TASK_UI_TO_DB_STATUS[payload.status];
        }
        if (typeof payload.priority === "string" && TASK_UI_TO_DB_PRIORITY[payload.priority]) {
          updateFields.priority = TASK_UI_TO_DB_PRIORITY[payload.priority];
        }
        if (typeof payload.assignee === "string") {
          updateFields.description = `[Assignee: ${payload.assignee}]`;
        }
        const { error } = await adminClient.from("tenant_tasks").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("task.updated", "tenant_tasks", id, updateFields);
        break;
      }
      case "task.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient.from("tenant_tasks").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("task.deleted", "tenant_tasks", id);
        break;
      }

      // ----------------------- INVOICES -----------------------
      case "invoice.create": {
        const clientName = String(payload.clientName || "").trim();
        const invoiceNumber = String(payload.invoiceNumber || `INV-${Date.now().toString().slice(-5)}`).trim();
        const amount = Number(payload.amount ?? 0);
        const service = String(payload.service || "Engineering Retainer").trim();
        if (!clientName || !Number.isFinite(amount) || amount <= 0) {
          return NextResponse.json({ error: "Client organization and valid invoice amount are required." }, { status: 400 });
        }
        const { data: matchingOrgs } = await adminClient
          .from("organizations")
          .select("id")
          .ilike("name", clientName)
          .neq("status", "deleted")
          .limit(1);
        let organizationId = matchingOrgs?.[0]?.id as string | undefined;
        if (!organizationId) {
          const { data: newOrg, error: orgErr } = await adminClient
            .from("organizations")
            .insert({ name: clientName, status: "active", created_by: actorId })
            .select("id")
            .single();
          if (orgErr || !newOrg) {
            return NextResponse.json({ error: orgErr?.message || "Failed to initialize client organization for invoice." }, { status: 400 });
          }
          organizationId = newOrg.id;
        }
        const amountCents = Math.round(amount * 100);
        const dbStatus = INVOICE_UI_TO_DB[String(payload.status || "Pending")] || "sent";
        const { data: created, error } = await adminClient
          .from("tenant_invoices")
          .insert({
            organization_id: organizationId,
            invoice_number: invoiceNumber,
            amount_cents: amountCents,
            currency: "USD",
            status: dbStatus,
            paid_at: dbStatus === "paid" ? new Date().toISOString() : null,
            notes: service,
            items: [
              {
                kind: "line_item",
                description: service,
                quantity: 1,
                unit_price_cents: amountCents,
                amount_cents: amountCents,
              },
            ],
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("invoice.created", "tenant_invoices", created?.id ?? null, { invoiceNumber, amount });
        break;
      }
      case "invoice.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = {};
        if (typeof payload.status === "string" && INVOICE_UI_TO_DB[payload.status]) {
          updateFields.status = INVOICE_UI_TO_DB[payload.status];
          updateFields.paid_at = payload.status === "Paid" ? new Date().toISOString() : null;
        }
        if (typeof payload.amount === "number" && payload.amount > 0) {
          updateFields.amount_cents = Math.round(payload.amount * 100);
        }
        if (typeof payload.service === "string") {
          updateFields.notes = payload.service;
          const { data: existing } = await adminClient.from("tenant_invoices").select("amount_cents").eq("id", id).maybeSingle();
          const cents = typeof updateFields.amount_cents === "number" ? updateFields.amount_cents : Number(existing?.amount_cents ?? 0);
          updateFields.items = [{ kind: "line_item", description: payload.service, quantity: 1, unit_price_cents: cents, amount_cents: cents }];
        }
        const { error } = await adminClient.from("tenant_invoices").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("invoice.updated", "tenant_invoices", id, updateFields);
        break;
      }
      case "invoice.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient.from("tenant_invoices").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("invoice.deleted", "tenant_invoices", id);
        break;
      }

      // -------------------- SUPPORT TICKETS --------------------
      case "support.create": {
        const subject = String(payload.subject || "").trim();
        const orgName = String(payload.clientOrg || "").trim();
        if (!subject) return NextResponse.json({ error: "Ticket subject is required." }, { status: 400 });
        let organizationId: string | null = null;
        if (orgName) {
          const { data: matchingOrgs } = await adminClient
            .from("organizations")
            .select("id")
            .ilike("name", orgName)
            .neq("status", "deleted")
            .limit(1);
          organizationId = matchingOrgs?.[0]?.id ?? null;
        }
        const ticketNumber = String(payload.ticketCode || `TKT-${Date.now().toString().slice(-4)}`);
        const dbStatus = TICKET_UI_TO_DB_STATUS[String(payload.status || "Open")] || "new";
        const { data: created, error } = await adminClient
          .from("support_tickets")
          .insert({
            ticket_number: ticketNumber,
            organization_id: organizationId,
            customer_id: actorId,
            title: subject,
            category: "technical",
            priority: TICKET_UI_TO_DB_PRIORITY[String(payload.priority || "P2 - High")] || "high",
            status: dbStatus,
            resolved_at: dbStatus === "resolved" ? new Date().toISOString() : null,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("support_ticket.created", "support_tickets", created?.id ?? null, { ticketNumber, subject });
        break;
      }
      case "support.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = { updated_at: new Date().toISOString() };
        if (typeof payload.subject === "string" && payload.subject.trim()) updateFields.title = payload.subject.trim();
        if (typeof payload.priority === "string" && TICKET_UI_TO_DB_PRIORITY[payload.priority]) {
          updateFields.priority = TICKET_UI_TO_DB_PRIORITY[payload.priority];
        }
        if (typeof payload.status === "string" && TICKET_UI_TO_DB_STATUS[payload.status]) {
          const nextStatus = TICKET_UI_TO_DB_STATUS[payload.status];
          updateFields.status = nextStatus;
          updateFields.resolved_at = nextStatus === "resolved" ? new Date().toISOString() : null;
        }
        const { error } = await adminClient.from("support_tickets").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("support_ticket.updated", "support_tickets", id, updateFields);
        break;
      }
      case "support.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient.from("support_tickets").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("support_ticket.deleted", "support_tickets", id);
        break;
      }

      // ------------------------- BLOG -------------------------
      case "blog.create": {
        const title = String(payload.title || "").trim();
        if (!title) return NextResponse.json({ error: "Article title is required." }, { status: 400 });
        const published = payload.published !== false;
        const { data: created, error } = await adminClient
          .from("cms_posts")
          .insert({
            slug: slugify(title, "post"),
            title,
            excerpt: `${String(payload.category || "Engineering")} · ${String(payload.readTime || "5 min read")}`,
            content: String(payload.content || title),
            tags: [String(payload.category || "System Architecture")],
            author_name: String(payload.author || auth.ctx.fullName || "TheCodexThrill"),
            author_id: actorId,
            reading_time: String(payload.readTime || "6 min read"),
            status: published ? "published" : "draft",
            published_at: published ? new Date().toISOString() : null,
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_post.created", "cms_posts", created?.id ?? null, { title });
        break;
      }
      case "blog.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.title === "string" && payload.title.trim()) updateFields.title = payload.title.trim();
        if (typeof payload.category === "string") updateFields.tags = [payload.category];
        if (typeof payload.readTime === "string") updateFields.reading_time = payload.readTime;
        if (typeof payload.author === "string") updateFields.author_name = payload.author;
        if (typeof payload.published === "boolean") {
          updateFields.status = payload.published ? "published" : "draft";
          updateFields.published_at = payload.published ? new Date().toISOString() : null;
        }
        const { error } = await adminClient.from("cms_posts").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_post.updated", "cms_posts", id, updateFields);
        break;
      }
      case "blog.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient.from("cms_posts").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_post.deleted", "cms_posts", id);
        break;
      }

      // ---------------------- PORTFOLIO ----------------------
      case "portfolio.create": {
        const title = String(payload.title || "").trim();
        if (!title) return NextResponse.json({ error: "Case study title is required." }, { status: 400 });
        const m1 = String(payload.impactMetric1 || "99.9%");
        const l1 = String(payload.impactLabel1 || "Uptime SLA");
        const m2 = String(payload.impactMetric2 || "3.2x");
        const l2 = String(payload.impactLabel2 || "Velocity Gain");
        const { data: created, error } = await adminClient
          .from("cms_case_studies")
          .insert({
            slug: slugify(title, "case-study"),
            title,
            client_name: String(payload.client || "Enterprise Client"),
            industry: String(payload.industry || "SaaS"),
            category: String(payload.projectType || "Web Platform"),
            summary: String(payload.summary || title),
            challenge: String(payload.challenge || "Complex multi-tenant scalability requirements."),
            solution: String(payload.solution || "Full-stack Next.js and Supabase RLS architecture."),
            technologies: Array.isArray(payload.techStack) ? payload.techStack.map(String) : ["Next.js", "PostgreSQL"],
            results: [`${m1}: ${l1}`, `${m2}: ${l2}`],
            cover_image_url: typeof payload.imageUrl === "string" && payload.imageUrl ? payload.imageUrl : null,
            external_url: typeof payload.liveUrl === "string" && payload.liveUrl ? payload.liveUrl : null,
            featured: Boolean(payload.isFeatured ?? true),
            status: "published",
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_case_study.created", "cms_case_studies", created?.id ?? null, { title });
        break;
      }
      case "portfolio.update": {
        const id = String(payload.id || "");
        if (!isUuid(id)) {
          const title = String(payload.title || "Case Study").trim();
          const { error } = await adminClient.from("cms_case_studies").insert({
            slug: slugify(title, "case-study"),
            title,
            client_name: String(payload.client || "Enterprise Client"),
            industry: String(payload.industry || "SaaS"),
            category: String(payload.projectType || "Web Platform"),
            summary: String(payload.summary || title),
            challenge: String(payload.challenge || "Enterprise architecture scalability."),
            solution: String(payload.solution || "Full-stack Next.js and Supabase RLS."),
            technologies: Array.isArray(payload.techStack) ? payload.techStack.map(String) : ["Next.js", "PostgreSQL"],
            cover_image_url: typeof payload.imageUrl === "string" && payload.imageUrl ? payload.imageUrl : null,
            external_url: typeof payload.liveUrl === "string" && payload.liveUrl ? payload.liveUrl : null,
            featured: Boolean(payload.isFeatured ?? true),
            status: "published",
            created_by: actorId,
            updated_by: actorId,
          });
          if (error) return NextResponse.json({ error: error.message }, { status: 400 });
          break;
        }
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.title === "string" && payload.title.trim()) updateFields.title = payload.title.trim();
        if (typeof payload.client === "string") updateFields.client_name = payload.client;
        if (typeof payload.industry === "string") updateFields.industry = payload.industry;
        if (typeof payload.projectType === "string") updateFields.category = payload.projectType;
        if (typeof payload.summary === "string") updateFields.summary = payload.summary;
        if (typeof payload.challenge === "string") updateFields.challenge = payload.challenge;
        if (typeof payload.solution === "string") updateFields.solution = payload.solution;
        if (Array.isArray(payload.techStack)) updateFields.technologies = payload.techStack.map(String);
        if (typeof payload.imageUrl === "string") updateFields.cover_image_url = payload.imageUrl || null;
        if (typeof payload.liveUrl === "string") updateFields.external_url = payload.liveUrl || null;
        if (typeof payload.isFeatured === "boolean") updateFields.featured = payload.isFeatured;
        if (typeof payload.impactMetric1 === "string" || typeof payload.impactLabel1 === "string") {
          updateFields.results = [
            `${String(payload.impactMetric1 || "99.9%")}: ${String(payload.impactLabel1 || "Uptime SLA")}`,
            `${String(payload.impactMetric2 || "SLA")}: ${String(payload.impactLabel2 || "Verified")}`,
          ];
        }
        const { error } = await adminClient.from("cms_case_studies").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_case_study.updated", "cms_case_studies", id, updateFields);
        break;
      }
      case "portfolio.delete": {
        const id = String(payload.id || "");
        if (!isUuid(id)) break;
        const { error } = await adminClient.from("cms_case_studies").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_case_study.deleted", "cms_case_studies", id);
        break;
      }

      // ------------------------ FILES ------------------------
      case "file.create": {
        const name = String(payload.name || "").trim();
        if (!name) return NextResponse.json({ error: "File name is required." }, { status: 400 });
        const sizeStr = String(payload.size || "128 KB");
        const numMatch = sizeStr.match(/[\d.]+/);
        const numericVal = numMatch ? Number(numMatch[0]) : 128;
        const sizeBytes = sizeStr.toUpperCase().includes("MB")
          ? Math.max(1, Math.round(numericVal * 1024 * 1024))
          : Math.max(1, Math.round(numericVal * 1024));
        const storagePath = `manifests/${Date.now()}-${slugify(name, "asset")}`;
        const { data: created, error } = await adminClient
          .from("cms_media")
          .insert({
            file_name: name,
            storage_path: storagePath,
            public_url: String(payload.sha256 || storagePath),
            mime_type: String(payload.type || "application/json"),
            file_size_bytes: sizeBytes,
            category: "manifest",
            uploaded_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_media.created", "cms_media", created?.id ?? null, { name });
        break;
      }
      case "file.delete": {
        const rawId = String(payload.id || "");
        if (rawId.startsWith("doc:")) {
          const docId = rawId.slice(4);
          const { error } = await adminClient.from("tenant_documents").delete().eq("id", docId);
          if (error) return NextResponse.json({ error: error.message }, { status: 400 });
          await writeAudit("tenant_documents.deleted", "tenant_documents", docId);
        } else {
          const mediaId = rawId.startsWith("media:") ? rawId.slice(6) : rawId;
          const { error } = await adminClient.from("cms_media").delete().eq("id", mediaId);
          if (error) return NextResponse.json({ error: error.message }, { status: 400 });
          await writeAudit("cms_media.deleted", "cms_media", mediaId);
        }
        break;
      }

      // ----------------------- SERVICES -----------------------
      case "service.create": {
        const title = String(payload.title || "").trim();
        if (!title) return NextResponse.json({ error: "Service title is required." }, { status: 400 });
        const { data: created, error } = await adminClient
          .from("cms_services")
          .insert({
            slug: slugify(String(payload.slug || title), "service"),
            title,
            short_description: String(payload.shortDesc || title),
            full_description: String(payload.fullDesc || payload.shortDesc || title),
            icon_name: String(payload.icon || "Code2"),
            features: Array.isArray(payload.features) ? payload.features.map(String) : [],
            pricing_overview: String(payload.startingPrice || "$10,000+"),
            status: "published",
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_service.created", "cms_services", created?.id ?? null, { title });
        break;
      }
      case "service.update": {
        const id = String(payload.id || "");
        if (!isUuid(id)) {
          const title = String(payload.title || "Engineering Service").trim();
          const { error } = await adminClient.from("cms_services").insert({
            slug: slugify(String(payload.slug || title), "service"),
            title,
            short_description: String(payload.shortDesc || title),
            full_description: String(payload.fullDesc || payload.shortDesc || title),
            icon_name: String(payload.icon || "Code2"),
            features: Array.isArray(payload.features) ? payload.features.map(String) : [],
            pricing_overview: String(payload.startingPrice || "$10,000+"),
            status: "published",
            created_by: actorId,
            updated_by: actorId,
          });
          if (error) return NextResponse.json({ error: error.message }, { status: 400 });
          break;
        }
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.title === "string") updateFields.title = payload.title;
        if (typeof payload.shortDesc === "string") updateFields.short_description = payload.shortDesc;
        if (typeof payload.fullDesc === "string") updateFields.full_description = payload.fullDesc;
        if (typeof payload.icon === "string") updateFields.icon_name = payload.icon;
        if (typeof payload.startingPrice === "string") updateFields.pricing_overview = payload.startingPrice;
        if (Array.isArray(payload.features)) updateFields.features = payload.features.map(String);
        const { error } = await adminClient.from("cms_services").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_service.updated", "cms_services", id, updateFields);
        break;
      }
      case "service.delete": {
        const id = String(payload.id || "");
        if (!isUuid(id)) break;
        const { error } = await adminClient.from("cms_services").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_service.deleted", "cms_services", id);
        break;
      }

      // ---------------------- HERO SLIDES ----------------------
      case "slide.create": {
        const title = String(payload.title || "").trim();
        if (!title) return NextResponse.json({ error: "Slide title is required." }, { status: 400 });
        const { data: created, error } = await adminClient
          .from("cms_hero_slides")
          .insert({
            title,
            label: title,
            tagline: String(payload.subtitle || ""),
            image_url: String(payload.mediaUrl || "/brand/thecodexthrill-banner.jpg"),
            alt_text: title,
            status: payload.status === "draft" || payload.status === "archived" ? payload.status : "published",
            sort_order: Number(payload.order ?? 0),
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_hero_slide.created", "cms_hero_slides", created?.id ?? null, { title });
        break;
      }
      case "slide.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.title === "string") {
          updateFields.title = payload.title;
          updateFields.label = payload.title;
        }
        if (typeof payload.subtitle === "string") updateFields.tagline = payload.subtitle;
        if (typeof payload.mediaUrl === "string") updateFields.image_url = payload.mediaUrl;
        if (typeof payload.order === "number") updateFields.sort_order = payload.order;
        if (typeof payload.status === "string") updateFields.status = payload.status;
        const { error } = await adminClient.from("cms_hero_slides").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_hero_slide.updated", "cms_hero_slides", id, updateFields);
        break;
      }
      case "slide.delete": {
        const id = String(payload.id || "");
        if (!isUuid(id)) break;
        const { error } = await adminClient.from("cms_hero_slides").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_hero_slide.deleted", "cms_hero_slides", id);
        break;
      }

      // ---------------------- TECH STACK ----------------------
      case "tech.create": {
        const name = String(payload.name || "").trim();
        if (!name) return NextResponse.json({ error: "Technology name is required." }, { status: 400 });
        const { data: created, error } = await adminClient
          .from("cms_tech_stack")
          .insert({
            name,
            category: String(payload.category || "Backend"),
            role: String(payload.level || "Production"),
            icon_name: String(payload.icon || "Code2"),
            status: payload.featuredInHero === false ? "draft" : "published",
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_tech_stack.created", "cms_tech_stack", created?.id ?? null, { name });
        break;
      }
      case "tech.update": {
        const id = String(payload.id || "");
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.name === "string") updateFields.name = payload.name;
        if (typeof payload.category === "string") updateFields.category = payload.category;
        if (typeof payload.level === "string") updateFields.role = payload.level;
        if (typeof payload.icon === "string") updateFields.icon_name = payload.icon;
        if (typeof payload.featuredInHero === "boolean") {
          updateFields.status = payload.featuredInHero ? "published" : "draft";
        }
        const { error } = await adminClient.from("cms_tech_stack").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_tech_stack.updated", "cms_tech_stack", id, updateFields);
        break;
      }
      case "tech.delete": {
        const id = String(payload.id || "");
        const { error } = await adminClient.from("cms_tech_stack").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_tech_stack.deleted", "cms_tech_stack", id);
        break;
      }

      // ---------------------- DELIVERY PROCESS STEPS ----------------------
      case "process_step.create": {
        const name = String(payload.name || "").trim();
        const summary = String(payload.summary || "").trim();
        if (!name || !summary) {
          return NextResponse.json({ error: "Process step name and summary are required." }, { status: 400 });
        }
        const deliverables = Array.isArray(payload.deliverables)
          ? payload.deliverables.map((d) => String(d).trim()).filter(Boolean)
          : [];
        const { data: created, error } = await adminClient
          .from("cms_process_steps")
          .insert({
            step_number: String(payload.stepNumber || "01"),
            phase_name: String(payload.phaseName || "Engineering Phase"),
            name,
            duration: String(payload.duration || "1 Week"),
            icon_name: String(payload.iconName || "Compass"),
            summary,
            deliverables,
            quality_gate: String(payload.qualityGate || "Verified Sign-Off"),
            status: payload.status === "draft" || payload.status === "review" || payload.status === "archived"
              ? payload.status
              : "published",
            sort_order: Number(payload.order ?? 1),
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_process_step.created", "cms_process_steps", created?.id ?? null, { name });
        break;
      }
      case "process_step.update": {
        const id = String(payload.id || "");
        if (!isUuid(id)) {
          return NextResponse.json({ error: "Valid database process step ID required." }, { status: 400 });
        }
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.stepNumber === "string") updateFields.step_number = payload.stepNumber;
        if (typeof payload.phaseName === "string") updateFields.phase_name = payload.phaseName;
        if (typeof payload.name === "string") updateFields.name = payload.name;
        if (typeof payload.duration === "string") updateFields.duration = payload.duration;
        if (typeof payload.iconName === "string") updateFields.icon_name = payload.iconName;
        if (typeof payload.summary === "string") updateFields.summary = payload.summary;
        if (Array.isArray(payload.deliverables)) {
          updateFields.deliverables = payload.deliverables.map((d) => String(d).trim()).filter(Boolean);
        }
        if (typeof payload.qualityGate === "string") updateFields.quality_gate = payload.qualityGate;
        if (typeof payload.order === "number") updateFields.sort_order = payload.order;
        if (payload.status === "draft" || payload.status === "review" || payload.status === "published" || payload.status === "archived") {
          updateFields.status = payload.status;
        }
        const { error } = await adminClient.from("cms_process_steps").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_process_step.updated", "cms_process_steps", id, updateFields);
        break;
      }
      case "process_step.delete": {
        const id = String(payload.id || "");
        if (!isUuid(id)) break;
        const { error } = await adminClient.from("cms_process_steps").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_process_step.deleted", "cms_process_steps", id);
        break;
      }

      // ---------------------- ENGINEERING FAQS ----------------------
      case "faq.create": {
        const question = String(payload.question || "").trim();
        const answer = String(payload.answer || "").trim();
        if (!question || !answer) {
          return NextResponse.json({ error: "FAQ question and answer are required." }, { status: 400 });
        }
        const { data: created, error } = await adminClient
          .from("cms_faqs")
          .insert({
            question,
            answer,
            category: String(payload.category || "General"),
            status: payload.status === "draft" || payload.status === "review" || payload.status === "archived"
              ? payload.status
              : "published",
            sort_order: Number(payload.order ?? 1),
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_faq.created", "cms_faqs", created?.id ?? null, { question });
        break;
      }
      case "faq.update": {
        const id = String(payload.id || "");
        if (!isUuid(id)) {
          return NextResponse.json({ error: "Valid database FAQ ID required." }, { status: 400 });
        }
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.question === "string") updateFields.question = payload.question;
        if (typeof payload.answer === "string") updateFields.answer = payload.answer;
        if (typeof payload.category === "string") updateFields.category = payload.category;
        if (typeof payload.order === "number") updateFields.sort_order = payload.order;
        if (payload.status === "draft" || payload.status === "review" || payload.status === "published" || payload.status === "archived") {
          updateFields.status = payload.status;
        }
        const { error } = await adminClient.from("cms_faqs").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_faq.updated", "cms_faqs", id, updateFields);
        break;
      }
      case "faq.delete": {
        const id = String(payload.id || "");
        if (!isUuid(id)) break;
        const { error } = await adminClient.from("cms_faqs").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_faq.deleted", "cms_faqs", id);
        break;
      }

      // ---------------------- SECTOR / INDUSTRY CAPABILITIES ----------------------
      case "industry.create": {
        const title = String(payload.title || "").trim();
        const challenge = String(payload.challenge || "").trim();
        const solution = String(payload.solution || "").trim();
        if (!title || !challenge || !solution) {
          return NextResponse.json({ error: "Industry title, challenge, and solution are required." }, { status: 400 });
        }
        const complianceTags = Array.isArray(payload.complianceTags)
          ? payload.complianceTags.map((t) => String(t).trim()).filter(Boolean)
          : [];
        const { data: created, error } = await adminClient
          .from("cms_industries")
          .insert({
            slug: slugify(title, "industry"),
            title,
            accent: String(payload.accent || "Enterprise Ready"),
            icon_name: String(payload.iconName || "Landmark"),
            challenge,
            solution,
            compliance_tags: complianceTags,
            metrics: String(payload.metrics || "Production Verified"),
            status: payload.status === "draft" || payload.status === "review" || payload.status === "archived"
              ? payload.status
              : "published",
            sort_order: Number(payload.order ?? 1),
            created_by: actorId,
            updated_by: actorId,
          })
          .select("id")
          .single();
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_industry.created", "cms_industries", created?.id ?? null, { title });
        break;
      }
      case "industry.update": {
        const id = String(payload.id || "");
        if (!isUuid(id)) {
          return NextResponse.json({ error: "Valid database industry ID required." }, { status: 400 });
        }
        const updateFields: Record<string, unknown> = { updated_by: actorId };
        if (typeof payload.title === "string") updateFields.title = payload.title;
        if (typeof payload.accent === "string") updateFields.accent = payload.accent;
        if (typeof payload.iconName === "string") updateFields.icon_name = payload.iconName;
        if (typeof payload.challenge === "string") updateFields.challenge = payload.challenge;
        if (typeof payload.solution === "string") updateFields.solution = payload.solution;
        if (Array.isArray(payload.complianceTags)) {
          updateFields.compliance_tags = payload.complianceTags.map((t) => String(t).trim()).filter(Boolean);
        }
        if (typeof payload.metrics === "string") updateFields.metrics = payload.metrics;
        if (typeof payload.order === "number") updateFields.sort_order = payload.order;
        if (payload.status === "draft" || payload.status === "review" || payload.status === "published" || payload.status === "archived") {
          updateFields.status = payload.status;
        }
        const { error } = await adminClient.from("cms_industries").update(updateFields).eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_industry.updated", "cms_industries", id, updateFields);
        break;
      }
      case "industry.delete": {
        const id = String(payload.id || "");
        if (!isUuid(id)) break;
        const { error } = await adminClient.from("cms_industries").delete().eq("id", id);
        if (error) return NextResponse.json({ error: error.message }, { status: 400 });
        await writeAudit("cms_industry.deleted", "cms_industries", id);
        break;
      }

      // ---------------------- VERIFICATION CERTIFICATES ----------------------
      case "verification.create":
      case "verification.update":
      case "verification.delete": {
        const { data: existingPage } = await adminClient
          .from("cms_pages")
          .select("content")
          .eq("slug", "verifications")
          .maybeSingle();

        let currentList: VerificationRecord[] = [...initialVerificationRecords];
        if (existingPage?.content) {
          let parsed: unknown = existingPage.content;
          if (typeof existingPage.content === "string") {
            try {
              parsed = JSON.parse(existingPage.content);
            } catch {
              parsed = null;
            }
          }
          if (Array.isArray(parsed)) {
            currentList = parsed as VerificationRecord[];
          }
        }

        if (action === "verification.create") {
          const verificationCode = String(payload.verificationCode || "").trim().toUpperCase();
          const recipientName = String(payload.recipientName || "").trim();
          const projectTitle = String(payload.projectTitle || "").trim();
          if (!verificationCode || !recipientName || !projectTitle) {
            return NextResponse.json({ error: "Verification code, recipient, and project title are required." }, { status: 400 });
          }
          const cryptoBytes = Array.from({ length: 32 }, () =>
            Math.floor(Math.random() * 256).toString(16).padStart(2, "0"),
          ).join("");
          const createdRecord: VerificationRecord = {
            id: String(payload.id || `vr-${Date.now()}`),
            verificationCode,
            recipientName,
            projectTitle,
            type: (payload.type as VerificationRecord["type"]) || "Project Delivery Sign-off",
            issueDate: String(payload.issueDate || new Date().toISOString().slice(0, 10)),
            validUntil: String(payload.validUntil || ""),
            status: (payload.status as VerificationRecord["status"]) || "Valid",
            architectureStack: Array.isArray(payload.architectureStack) ? (payload.architectureStack as string[]) : [],
            deliverables: Array.isArray(payload.deliverables) ? (payload.deliverables as string[]) : [],
            gitCommitHash: String(payload.gitCommitHash || ""),
            leadArchitect: String(payload.leadArchitect || "TheCodexThrill Engineering Board"),
            issuer: String(payload.issuer || "TheCodexThrill India"),
            cryptographicHash: String(payload.cryptographicHash || `0x${cryptoBytes}`),
          };
          currentList = [createdRecord, ...currentList];
          await writeAudit("verification.created", "cms_pages", null, { verificationCode, recipientName });
        } else if (action === "verification.update") {
          const id = String(payload.id || "");
          currentList = currentList.map((item) =>
            item.id === id ? { ...item, ...(payload as Partial<VerificationRecord>), id } : item,
          );
          await writeAudit("verification.updated", "cms_pages", null, { id });
        } else {
          const id = String(payload.id || "");
          currentList = currentList.filter((item) => item.id !== id);
          await writeAudit("verification.deleted", "cms_pages", null, { id });
        }

        const { error: upsertErr } = await adminClient
          .from("cms_pages")
          .upsert(
            {
              slug: "verifications",
              title: "Authenticity & IP Verifications",
              content: currentList,
              status: "published",
              published_at: new Date().toISOString(),
              updated_by: actorId,
            },
            { onConflict: "slug" },
          );
        if (upsertErr) return NextResponse.json({ error: upsertErr.message }, { status: 400 });
        break;
      }

      default:
        return NextResponse.json({ error: `Unsupported workspace action: ${action}` }, { status: 400 });
    }

    const freshWorkspace = await fetchFullWorkspaceData(actorId);
    return NextResponse.json(
      { ok: true, workspace: freshWorkspace },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Database mutation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
