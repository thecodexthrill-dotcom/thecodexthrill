import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  COMPANY_OFFICIAL_GMAIL,
  SUPER_ADMIN_GMAIL,
} from "@/services/leadEmailService";

const inboundLeadSchema = z.object({
  id: z.string().optional(),
  clientName: z.string().trim().min(1).max(160),
  email: z.string().trim().email().max(320),
  phone: z.string().trim().max(80).optional(),
  company: z.string().trim().max(160).optional(),
  serviceInterested: z.string().trim().max(200).optional(),
  budgetRange: z.string().trim().max(120).optional(),
  timeline: z.string().trim().max(120).optional(),
  message: z.string().trim().max(10000).optional(),
  submittedAt: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const rawBody = await request.json().catch(() => null);
    const parsed = inboundLeadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Valid clientName and email are required." },
        { status: 400 },
      );
    }

    const input = parsed.data;
    const serviceInterested = input.serviceInterested || "General Inquiry";
    const budgetRange = input.budgetRange || "Flexible";
    const timeline = input.timeline || "Immediate";
    const phone = input.phone || "Not provided";
    const company = input.company || "Independent";

    const metadataLine = `[Service: ${serviceInterested}] [Budget: ${budgetRange}] [Timeline: ${timeline}] [Phone: ${phone}]`;
    const dbMessage = input.message
      ? `${metadataLine}\n${input.message}`
      : metadataLine;

    const supabase = createAdminClient();

    const { data: insertedLead, error: insertError } = await supabase
      .from("platform_sales_leads")
      .insert({
        contact_name: input.clientName,
        email: input.email.toLowerCase(),
        company_name: company,
        message: dbMessage,
        source: "website",
        stage: "new",
      })
      .select("id, contact_name, email, company_name, message, stage, created_at")
      .single();

    if (insertError || !insertedLead) {
      return NextResponse.json(
        { error: insertError?.message || "Failed to record lead in database." },
        { status: 500 },
      );
    }

    // Notify the singleton Super Admin stored in database
    try {
      const { data: superAdminRow } = await supabase
        .from("platform_super_admin_designation")
        .select("user_id")
        .eq("slot", 1)
        .maybeSingle();

      if (superAdminRow?.user_id) {
        await supabase.from("user_notifications").insert({
          user_id: superAdminRow.user_id,
          title: `New Website Lead: ${input.clientName}`,
          message: `${input.clientName} (${company}) requested ${serviceInterested} · ${budgetRange}.`,
          type: "system",
          link_url: "/admin/leads",
        });
      }

      await supabase.from("audit_events").insert({
        actor_user_id: superAdminRow?.user_id ?? null,
        scope: "platform",
        action: "lead.inbound_submitted",
        target_type: "platform_sales_leads",
        target_id: insertedLead.id,
        details: {
          email: input.email.toLowerCase(),
          company,
          serviceInterested,
          budgetRange,
        },
      });
    } catch {
      // Non-blocking notification/audit write
    }

    // Dispatch Email notification exclusively to the configured lead recipients
    const submittedAt = insertedLead.created_at || new Date().toISOString();
    const emailPayload = {
      _subject: `🔥 [NEW LEAD] ${input.clientName} - ${company} | TheCodexThrill`,
      _replyto: input.email,
      _cc: COMPANY_OFFICIAL_GMAIL,
      clientName: input.clientName,
      clientEmail: input.email,
      phone,
      company,
      serviceInterested,
      budgetRange,
      timeline,
      message: input.message || "",
      submittedAt,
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
      lead: {
        id: insertedLead.id,
        clientName: insertedLead.contact_name,
        email: insertedLead.email,
        phone,
        company: insertedLead.company_name || company,
        serviceInterested,
        budgetRange,
        timeline,
        message: input.message || "",
        status: "New",
        submittedAt: new Date(submittedAt).toLocaleString("en-US"),
        emailDispatched: true,
        notifiedRecipients: [SUPER_ADMIN_GMAIL, COMPANY_OFFICIAL_GMAIL],
      },
      message: "Lead recorded in database and notification dispatched.",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to process lead";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
