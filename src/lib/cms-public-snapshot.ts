import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { getSupabasePublicEnv } from "@/lib/env";
import { initialHeroConfig } from "@/data/companyInitialData";
import type {
  CaseStudyItem,
  CompanyServiceItem,
  FaqItem,
  HeroConfig,
  HeroSlide,
  IndustryItem,
  ProcessStepItem,
  TechStackItem,
} from "@/types/company";

export const PUBLIC_CMS_MODULE_SLUGS = [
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
] as const;

export function sanitizePublicSettings(content: unknown): unknown {
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return content;
  }
  const clone = { ...(content as Record<string, unknown>) };
  delete clone.superAdminEmail;
  delete clone.primaryNotificationEmail;
  delete clone.secondaryNotificationEmail;
  return clone;
}

export function mapSiteHeroSettingToConfig(
  rawHeroSetting: unknown,
  existingHero?: unknown,
): HeroConfig {
  const heroObj =
    rawHeroSetting && typeof rawHeroSetting === "object" && !Array.isArray(rawHeroSetting)
      ? (rawHeroSetting as Record<string, unknown>)
      : {};
  const existingObj =
    existingHero &&
    typeof existingHero === "object" &&
    !Array.isArray(existingHero) &&
    !(existingHero as Record<string, unknown>).seeded
      ? (existingHero as Record<string, unknown>)
      : {};

  const primaryTitle =
    (typeof existingObj.primaryTitle === "string" && existingObj.primaryTitle) ||
    (typeof heroObj.title === "string" && heroObj.title) ||
    initialHeroConfig.primaryTitle ||
    `${initialHeroConfig.mainTitleStart} ${initialHeroConfig.highlightedWord} ${initialHeroConfig.mainTitleEnd}`;

  const leadParagraph =
    (typeof existingObj.leadParagraph === "string" && existingObj.leadParagraph) ||
    (typeof existingObj.subTitle === "string" && existingObj.subTitle) ||
    (typeof heroObj.lead === "string" && heroObj.lead) ||
    initialHeroConfig.leadParagraph ||
    initialHeroConfig.subTitle;

  const badgeText =
    (typeof existingObj.badgeText === "string" && existingObj.badgeText) ||
    (typeof heroObj.badge_text === "string" && heroObj.badge_text) ||
    initialHeroConfig.badgeText;

  const primaryCtaLabel =
    (typeof existingObj.primaryCtaLabel === "string" && existingObj.primaryCtaLabel) ||
    (typeof heroObj.primary_cta_label === "string" && heroObj.primary_cta_label) ||
    initialHeroConfig.primaryCtaLabel ||
    initialHeroConfig.primaryCtaText;

  const primaryCtaUrl =
    (typeof existingObj.primaryCtaUrl === "string" && existingObj.primaryCtaUrl) ||
    (typeof heroObj.primary_cta_url === "string" && heroObj.primary_cta_url) ||
    initialHeroConfig.primaryCtaUrl;

  const secondaryCtaLabel =
    (typeof existingObj.secondaryCtaLabel === "string" && existingObj.secondaryCtaLabel) ||
    (typeof heroObj.secondary_cta_label === "string" && heroObj.secondary_cta_label) ||
    initialHeroConfig.secondaryCtaLabel ||
    initialHeroConfig.secondaryCtaText;

  const secondaryCtaUrl =
    (typeof existingObj.secondaryCtaUrl === "string" && existingObj.secondaryCtaUrl) ||
    (typeof heroObj.secondary_cta_url === "string" && heroObj.secondary_cta_url) ||
    initialHeroConfig.secondaryCtaUrl;

  return {
    ...initialHeroConfig,
    ...(existingObj as Partial<HeroConfig>),
    badgeText,
    primaryTitle,
    leadParagraph,
    subTitle: leadParagraph,
    primaryCtaLabel,
    primaryCtaText: primaryCtaLabel,
    primaryCtaUrl,
    secondaryCtaLabel,
    secondaryCtaText: secondaryCtaLabel,
    secondaryCtaUrl,
    stats: Array.isArray(existingObj.stats) && existingObj.stats.length > 0
      ? (existingObj.stats as HeroConfig["stats"])
      : initialHeroConfig.stats,
  };
}

export async function getPublicCmsPagesSnapshot(): Promise<Record<string, unknown>> {
  const { url, key } = getSupabasePublicEnv();
  const supabase = createSupabaseClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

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
      .in("slug", [...PUBLIC_CMS_MODULE_SLUGS])
      .eq("status", "published"),
    supabase
      .from("cms_site_settings")
      .select("key, value")
      .in("key", ["company_settings", "hero_content", "branding", "contact"]),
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
    if (item.slug === "company-settings") {
      parsed = sanitizePublicSettings(parsed);
    }
    pages[item.slug] = parsed;
  }

  const settingsByKey = new Map<string, unknown>();
  for (const row of siteSettingsRes.data || []) {
    if (row.key) settingsByKey.set(row.key, row.value);
  }

  const companySettingVal = settingsByKey.get("company_settings");
  if (
    companySettingVal &&
    typeof companySettingVal === "object" &&
    !Array.isArray(companySettingVal)
  ) {
    const existingSettings =
      pages["company-settings"] &&
      typeof pages["company-settings"] === "object" &&
      !Array.isArray(pages["company-settings"])
        ? (pages["company-settings"] as Record<string, unknown>)
        : {};
    pages["company-settings"] = sanitizePublicSettings({
      ...existingSettings,
      ...(companySettingVal as Record<string, unknown>),
    });
  }

  const heroSettingVal = settingsByKey.get("hero_content");
  if (heroSettingVal || pages["hero"]) {
    pages["hero"] = mapSiteHeroSettingToConfig(heroSettingVal, pages["hero"]);
  }

  if (servicesRes.data && servicesRes.data.length > 0) {
    const mappedServices: CompanyServiceItem[] = servicesRes.data.map((row) => ({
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
    pages["services"] = mappedServices;
  }

  if (caseStudiesRes.data && caseStudiesRes.data.length > 0) {
    const mappedCases: CaseStudyItem[] = caseStudiesRes.data.map((row) => ({
      id: row.id,
      title: row.title,
      client: row.client_name,
      industry: row.industry,
      projectType: (row.category || "Web Platform") as CaseStudyItem["projectType"],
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
    pages["case-studies"] = mappedCases;
  }

  if (slidesRes.data && slidesRes.data.length > 0) {
    const mappedSlides: HeroSlide[] = slidesRes.data.map((row) => ({
      id: row.id,
      title: row.title,
      subtitle: row.tagline || row.label,
      status: row.status === "draft" || row.status === "archived" ? row.status : "published",
      order: Number(row.sort_order ?? 0),
      mediaUrl: row.image_url,
    }));
    pages["hero-slides"] = mappedSlides;
  }

  if (techRes.data && techRes.data.length > 0) {
    const mappedTech: TechStackItem[] = techRes.data.map((row) => ({
      id: row.id,
      name: row.name,
      category: (row.category || "Backend") as TechStackItem["category"],
      icon: row.icon_name || "Code2",
      level: row.role || "Production",
      featuredInHero: row.status === "published",
    }));
    pages["tech-stack"] = mappedTech;
  }

  if (processStepsRes.data && processStepsRes.data.length > 0) {
    const mappedSteps: ProcessStepItem[] = processStepsRes.data.map((row, idx) => ({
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
    pages["process-steps"] = mappedSteps;
  }

  if (faqsRes.data && faqsRes.data.length > 0) {
    const mappedFaqs: FaqItem[] = faqsRes.data.map((row, idx) => ({
      id: row.id,
      question: row.question,
      answer: row.answer,
      category: row.category || "General",
      status: row.status === "draft" || row.status === "review" || row.status === "archived" ? row.status : "published",
      order: Number(row.sort_order ?? idx + 1),
    }));
    pages["faqs"] = mappedFaqs;
  }

  if (industriesRes.data && industriesRes.data.length > 0) {
    const mappedIndustries: IndustryItem[] = industriesRes.data.map((row, idx) => ({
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
    pages["industries"] = mappedIndustries;
  }

  return pages;
}
