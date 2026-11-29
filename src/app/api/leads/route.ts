import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const SUPER_ADMIN_GMAIL = "priyanshugautamji0001@gmail.com";
const COMPANY_OFFICIAL_GMAIL = "thecodexthrill@gmail.com";

export async function POST(request: NextRequest) {
  try {
    const lead = await request.json();

    if (!lead || !lead.clientName || !lead.email) {
      return NextResponse.json({ error: "clientName and email are required" }, { status: 400 });
    }

    const leadRecord = {
      id: lead.id || `lead-${Date.now()}`,
      clientName: lead.clientName,
      email: lead.email,
      phone: lead.phone || "Not provided",
      company: lead.company || "Not provided",
      serviceInterested: lead.serviceInterested || "General Inquiry",
      budgetRange: lead.budgetRange || "Flexible",
      timeline: lead.timeline || "Immediate",
      message: lead.message || "",
      submittedAt: lead.submittedAt || new Date().toISOString(),
      status: "new",
    };

    const supabase = createAdminClient();

    // 1. Fetch existing leads list from cms_pages
    const { data: pageData } = await supabase
      .from("cms_pages")
      .select("content")
      .eq("slug", "leads")
      .maybeSingle();

    let existingLeads: any[] = [];
    if (pageData?.content) {
      try {
        existingLeads = typeof pageData.content === "string" ? JSON.parse(pageData.content) : pageData.content;
        if (!Array.isArray(existingLeads)) existingLeads = [];
      } catch {
        existingLeads = [];
      }
    }

    const updatedLeads = [leadRecord, ...existingLeads];

    // 2. Persist updated leads to cms_pages table
    await supabase.from("cms_pages").upsert(
      {
        slug: "leads",
        title: "Client Inbound Leads",
        content: JSON.stringify(updatedLeads),
        status: "published",
        updated_at: new Date().toISOString(),
      },
      { onConflict: "slug" }
    );

    // 3. Also insert into sales_leads table if table exists
    try {
      await supabase.from("sales_leads").insert({
        client_name: leadRecord.clientName,
        email: leadRecord.email,
        phone: leadRecord.phone,
        company: leadRecord.company,
        service_interested: leadRecord.serviceInterested,
        budget_range: leadRecord.budgetRange,
        message: leadRecord.message,
        metadata: { timeline: leadRecord.timeline, id: leadRecord.id },
      });
    } catch {
      // Ignore if table has slightly different column definitions
    }

    // 4. Dispatch Email notification to both emails
    const emailPayload = {
      _subject: `🔥 [NEW LEAD] ${leadRecord.clientName} - ${leadRecord.company} | TheCodexThrill`,
      _replyto: leadRecord.email,
      _cc: COMPANY_OFFICIAL_GMAIL,
      clientName: leadRecord.clientName,
      clientEmail: leadRecord.email,
      phone: leadRecord.phone,
      company: leadRecord.company,
      serviceInterested: leadRecord.serviceInterested,
      budgetRange: leadRecord.budgetRange,
      timeline: leadRecord.timeline,
      message: leadRecord.message,
      submittedAt: leadRecord.submittedAt,
      superAdminRecipient: SUPER_ADMIN_GMAIL,
      companyRecipient: COMPANY_OFFICIAL_GMAIL,
    };

    try {
      await fetch(`https://formsubmit.co/ajax/${SUPER_ADMIN_GMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(emailPayload),
      });
    } catch (e) {
      console.warn("[Lead Notification] Email dispatch fallback:", e);
    }

    return NextResponse.json({
      success: true,
      lead: leadRecord,
      message: "Lead recorded in database and notification dispatched.",
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to process lead" }, { status: 500 });
  }
}
