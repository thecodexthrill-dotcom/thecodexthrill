import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { initialVerificationRecords } from "@/data/companyInitialData";
import type { VerificationRecord } from "@/types/company";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = (searchParams.get("code") || "").trim().toUpperCase();

  if (!code) {
    return NextResponse.json(
      { error: "Verification code query parameter is required." },
      { status: 400 },
    );
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("cms_pages")
      .select("content")
      .eq("slug", "verifications")
      .maybeSingle();

    let records: VerificationRecord[] = initialVerificationRecords;
    if (!error && data?.content) {
      let parsed: unknown = data.content;
      if (typeof data.content === "string") {
        try {
          parsed = JSON.parse(data.content);
        } catch {
          parsed = null;
        }
      }
      if (Array.isArray(parsed) && parsed.length > 0) {
        records = parsed as VerificationRecord[];
      }
    }

    const match =
      records.find((r) => String(r.verificationCode || "").toUpperCase() === code) ||
      null;

    if (!match) {
      return NextResponse.json(
        { found: false, record: null },
        { status: 404, headers: { "cache-control": "no-store" } },
      );
    }

    return NextResponse.json(
      { found: true, record: match },
      { headers: { "cache-control": "no-store" } },
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Verification lookup failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
