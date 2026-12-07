import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import {
  mapSiteHeroSettingToConfig,
  sanitizePublicSettings,
} from "@/lib/cms-public-snapshot";
import {
  getAuthenticatedWorkspaceContext,
  requireAdminApiContext,
} from "@/lib/supabase/api-auth";

export const dynamic = "force-dynamic";

const PUBLIC_CMS_SLUGS = new Set([
  "company-settings",
  "announcement",
  "hero",
  "hero-slides",
  "megamenu",
  "services",
  "case-studies",
  "verifications",
  "testimonials",
  "tech-stack",
  "process-steps",
  "faqs",
  "industries",
  "blog-articles",
  "about-content",
  "files",
]);

const ADMIN_CMS_SLUGS = new Set([
  "leads",
  "clients",
  "projects",
  "tasks",
  "invoices",
  "support-tickets",
]);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  try {
    const { ctx, supabase } = await getAuthenticatedWorkspaceContext();
    const isPrivileged = Boolean(
      ctx && (ctx.isSuperAdmin || ctx.platformRoles.includes("platform_admin")),
    );
    const isAdminAuthorized = Boolean(
      ctx &&
        !ctx.isRevokedOrBanned &&
        (ctx.isSuperAdmin || ctx.platformRoles.length > 0) &&
        (!isPrivileged || ctx.mfaVerified),
    );

    if (slug) {
      const isAdminSlug = ADMIN_CMS_SLUGS.has(slug);
      const isPublicSlug = PUBLIC_CMS_SLUGS.has(slug);

      if (!isAdminSlug && !isPublicSlug) {
        return NextResponse.json({ error: "Module not found" }, { status: 404 });
      }
      if (isAdminSlug && !isAdminAuthorized) {
        return NextResponse.json({ error: "Admin authorization required" }, { status: 403 });
      }

      const { data, error } = await supabase
        .from("cms_pages")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
      if (!data) {
        return NextResponse.json({ error: "Page or module not found" }, { status: 404 });
      }

      let parsedContent: unknown = data.content;
      try {
        if (typeof data.content === "string") {
          parsedContent = JSON.parse(data.content);
        }
      } catch {
        // keep string
      }

      if (slug === "company-settings" && !isAdminAuthorized) {
        parsedContent = sanitizePublicSettings(parsedContent);
      }

      return NextResponse.json(
        {
          slug: data.slug,
          title: data.title,
          content: parsedContent,
          updated_at: data.updated_at,
        },
        { headers: { "cache-control": "no-store" } },
      );
    }

    const allowedSlugs = isAdminAuthorized
      ? [...PUBLIC_CMS_SLUGS, ...ADMIN_CMS_SLUGS]
      : [...PUBLIC_CMS_SLUGS];

    const [
      pagesRes,
      siteSettingsRes,
      servicesRes,
      caseStudiesRes,
      slidesRes,
      techRes,
      processStepsRes,
      faqsRes,
      industriesRes,
    ] = await Promise.all([
      supabase
        .from("cms_pages")
        .select("slug, title, content, updated_at")
        .in("slug", allowedSlugs),
      supabase
        .from("cms_site_settings")
        .select("key, value")
        .in("key", ["company_settings", "hero_content"]),
      supabase
        .from("cms_services")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("cms_case_studies")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("cms_hero_slides")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("cms_tech_stack")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("cms_process_steps")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("cms_faqs")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
      supabase
        .from("cms_industries")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true }),
    ]);

    if (pagesRes.error) {
      return NextResponse.json({ error: pagesRes.error.message }, { status: 500 });
    }

    const pages: Record<string, unknown> = {};
    for (const item of pagesRes.data || []) {
      let parsed: unknown = item.content;
      try {
        if (typeof item.content === "string") {
          parsed = JSON.parse(item.content);
        }
      } catch {
        // keep string
      }
      if (item.slug === "company-settings" && !isAdminAuthorized) {
        parsed = sanitizePublicSettings(parsed);
      }
      pages[item.slug] = parsed;
    }

    const settingsMap = new Map<string, unknown>();
    for (const row of Array.isArray(siteSettingsRes.data) ? siteSettingsRes.data : []) {
      if (row?.key) settingsMap.set(row.key, row.value);
    }

    const companySettingValue = settingsMap.get("company_settings");
    if (
      companySettingValue &&
      typeof companySettingValue === "object" &&
      !Array.isArray(companySettingValue)
    ) {
      const existingSettings =
        pages["company-settings"] &&
        typeof pages["company-settings"] === "object" &&
        !Array.isArray(pages["company-settings"])
          ? (pages["company-settings"] as Record<string, unknown>)
          : {};
      let merged = {
        ...existingSettings,
        ...(companySettingValue as Record<string, unknown>),
      };
      if (!isAdminAuthorized) {
        merged = sanitizePublicSettings(merged) as Record<string, unknown>;
      }
      pages["company-settings"] = merged;
    }

    const heroSettingValue = settingsMap.get("hero_content");
    if (heroSettingValue || pages["hero"]) {
      pages["hero"] = mapSiteHeroSettingToConfig(heroSettingValue, pages["hero"]);
    }

    if (servicesRes.data && servicesRes.data.length > 0) {
      pages["services"] = servicesRes.data.map((row) => ({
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
      }));
    }

    if (caseStudiesRes.data && caseStudiesRes.data.length > 0) {
      pages["case-studies"] = caseStudiesRes.data.map((row) => ({
        id: row.id,
        title: row.title,
        client: row.client_name,
        industry: row.industry,
        projectType: row.category || "Web Platform",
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
    }

    if (slidesRes.data && slidesRes.data.length > 0) {
      pages["hero-slides"] = slidesRes.data.map((row) => ({
        id: row.id,
        title: row.title,
        subtitle: row.tagline || row.label,
        status: row.status === "draft" || row.status === "archived" ? row.status : "published",
        order: Number(row.sort_order ?? 0),
        mediaUrl: row.image_url,
      }));
    }

    if (techRes.data && techRes.data.length > 0) {
      pages["tech-stack"] = techRes.data.map((row) => ({
        id: row.id,
        name: row.name,
        category: row.category || "Backend",
        icon: row.icon_name || "Code2",
        level: row.role || "Production",
        featuredInHero: row.status === "published",
      }));
    }

    if (processStepsRes.data && processStepsRes.data.length > 0) {
      pages["process-steps"] = processStepsRes.data.map((row, idx) => ({
        id: row.id,
        stepNumber: row.step_number || String(idx + 1).padStart(2, "0"),
        phaseName: row.phase_name || `Stage ${String(idx + 1).padStart(2, "0")}`,
        name: row.name,
        duration: row.duration || "Week 1",
        iconName: row.icon_name || "Compass",
        summary: row.summary,
        deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
        qualityGate: row.quality_gate || "Verified Sign-Off",
        status: row.status === "draft" || row.status === "review" || row.status === "archived" ? row.status : "published",
        order: Number(row.sort_order ?? idx + 1),
      }));
    }

    if (faqsRes.data && faqsRes.data.length > 0) {
      pages["faqs"] = faqsRes.data.map((row, idx) => ({
        id: row.id,
        question: row.question,
        answer: row.answer,
        category: row.category || "General",
        status: row.status === "draft" || row.status === "review" || row.status === "archived" ? row.status : "published",
        order: Number(row.sort_order ?? idx + 1),
      }));
    }

    if (industriesRes.data && industriesRes.data.length > 0) {
      pages["industries"] = industriesRes.data.map((row, idx) => ({
        id: row.id,
        slug: row.slug,
        title: row.title,
        accent: row.accent,
        iconName: row.icon_name || "Landmark",
        challenge: row.challenge,
        solution: row.solution,
        complianceTags: Array.isArray(row.compliance_tags) ? row.compliance_tags : [],
        metrics: row.metrics || "",
        status: row.status === "draft" || row.status === "review" || row.status === "archived" ? row.status : "published",
        order: Number(row.sort_order ?? idx + 1),
      }));
    }

    return NextResponse.json(
      { pages },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

const cmsPostSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(1).max(200).optional(),
  content: z.unknown(),
  status: z.enum(["draft", "review", "published", "archived"]).optional(),
});

export async function POST(request: NextRequest) {
  const auth = await requireAdminApiContext({
    requireSuperAdmin: true,
    requireAal2: true,
  });
  if (!auth.ok) return auth.response;

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = cmsPostSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid CMS payload." },
      { status: 400 },
    );
  }

  const { slug, title, content, status } = parsed.data;
  if (!PUBLIC_CMS_SLUGS.has(slug) && !ADMIN_CMS_SLUGS.has(slug)) {
    return NextResponse.json(
      { error: "Unsupported CMS module slug." },
      { status: 400 },
    );
  }

  const resolvedStatus = ADMIN_CMS_SLUGS.has(slug)
    ? "draft"
    : status || "published";
  const stringified =
    typeof content === "string" ? content : JSON.stringify(content ?? null);

  const { data, error } = await auth.supabase
    .from("cms_pages")
    .upsert(
      {
        slug,
        title: title || slug,
        content: stringified,
        status: resolvedStatus,
        published_at:
          resolvedStatus === "published" ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "slug" },
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json(
      { error: error.message || "Failed to persist CMS module." },
      { status: 500 },
    );
  }

  if (slug === "company-settings" && content && typeof content === "object" && !Array.isArray(content)) {
    const sanitizedSettings = sanitizePublicSettings(content) as Record<string, unknown>;
    await auth.supabase
      .from("cms_site_settings")
      .upsert(
        {
          key: "company_settings",
          value: sanitizedSettings,
          description: "Platform public company settings managed by Super Admin",
          updated_by: auth.ctx.user.id,
        },
        { onConflict: "key" },
      );
  }

  if (slug === "hero" && content && typeof content === "object" && !Array.isArray(content)) {
    const h = content as Record<string, unknown>;
    await auth.supabase
      .from("cms_site_settings")
      .upsert(
        {
          key: "hero_content",
          value: {
            badge_text: h.badgeText || "",
            title: h.primaryTitle || "",
            lead: h.leadParagraph || h.subTitle || "",
            primary_cta_label: h.primaryCtaLabel || h.primaryCtaText || "",
            primary_cta_url: h.primaryCtaUrl || "/contact",
            secondary_cta_label: h.secondaryCtaLabel || h.secondaryCtaText || "",
            secondary_cta_url: h.secondaryCtaUrl || "/portfolio",
          },
          description: "Main homepage Hero section copy and action URLs",
          updated_by: auth.ctx.user.id,
        },
        { onConflict: "key" },
      );
  }

  return NextResponse.json({
    success: true,
    data,
  });
}
