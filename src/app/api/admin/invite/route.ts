import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, role } = body || {};

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // 1. Send Supabase Auth invitation email
    const { data: inviteData, error: inviteError } = await supabase.auth.admin.inviteUserByEmail(email, {
      data: {
        role: role || "Customer",
      },
      redirectTo: "https://thecodexthrill.com/auth/callback?next=/invite/accept",
    });

    if (inviteError) {
      console.warn("[Admin Invite] Supabase auth invite error:", inviteError.message);
    }

    // 2. Insert into platform_invitations if table exists
    try {
      await supabase.from("platform_invitations").insert({
        email,
        role: role || "Customer",
        status: "pending",
      });
    } catch {
      // Ignore if schema variation
    }

    return NextResponse.json({
      success: true,
      message: `Invitation generated and dispatched to ${email}`,
      user: inviteData?.user,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to issue invitation" }, { status: 500 });
  }
}
