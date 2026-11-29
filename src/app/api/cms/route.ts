import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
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

function sanitizePublicSettings(content: unknown): unknown {
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return content;
  }
  const clone = { ...(content as Record<string, unknown>) };
  delete clone.superAdminEmail;
  return clone;
}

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

    const { data, error } = await supabase
      .from("cms_pages")
      .select("slug, title, content, updated_at")
      .in("slug", allowedSlugs);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const pages: Record<string, unknown> = {};
    for (const item of data || []) {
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
    const sanitizedSettings = { ...(content as Record<string, unknown>) };
    delete sanitizedSettings.superAdminEmail;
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

  return NextResponse.json({
    success: true,
    data,
  });
}
