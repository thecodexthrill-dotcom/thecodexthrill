import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");

  try {
    const supabase = createAdminClient();

    if (slug) {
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

      let parsedContent = data.content;
      try {
        if (typeof data.content === "string") {
          parsedContent = JSON.parse(data.content);
        }
      } catch {
        // keep string
      }

      return NextResponse.json({
        slug: data.slug,
        title: data.title,
        content: parsedContent,
        updated_at: data.updated_at,
      });
    }

    // Return all CMS modules
    const { data, error } = await supabase
      .from("cms_pages")
      .select("slug, title, content, updated_at");

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const pages: Record<string, any> = {};
    for (const item of data || []) {
      try {
        pages[item.slug] = typeof item.content === "string" ? JSON.parse(item.content) : item.content;
      } catch {
        pages[item.slug] = item.content;
      }
    }

    return NextResponse.json({ pages });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { slug, title, content, status } = body || {};

    if (!slug) {
      return NextResponse.json({ error: "Missing required slug" }, { status: 400 });
    }

    const supabase = createAdminClient();
    const stringified = typeof content === "string" ? content : JSON.stringify(content);

    const { data, error } = await supabase
      .from("cms_pages")
      .upsert(
        {
          slug,
          title: title || slug,
          content: stringified,
          status: status || "published",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "slug" }
      )
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}
