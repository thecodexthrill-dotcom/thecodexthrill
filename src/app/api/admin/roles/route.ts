import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, email, role, action } = body || {};

    if (!userId && !email) {
      return NextResponse.json({ error: "User ID or email is required" }, { status: 400 });
    }

    const supabase = createAdminClient();

    // Map UI role to database role
    const dbRoleMap: Record<string, string> = {
      "Super Admin": "super_admin",
      "Platform Admin": "platform_admin",
      "Developer": "developer",
      "Support Staff": "support_staff",
      "Organization Owner": "organization_owner",
      "Organization Admin": "organization_admin",
      "Project Manager": "project_manager",
      "Client Member": "client_member",
      "Customer": "customer",
    };

    const targetDbRole = dbRoleMap[role] || role;

    // If userId provided, update metadata and platform_role_assignments
    if (userId) {
      await supabase.auth.admin.updateUserById(userId, {
        user_metadata: { role: targetDbRole },
      });

      if (action === "revoke") {
        await supabase
          .from("platform_role_assignments")
          .update({ revoked_at: new Date().toISOString() })
          .eq("user_id", userId);
      } else if (["platform_admin", "developer", "support_staff"].includes(targetDbRole)) {
        await supabase.from("platform_role_assignments").upsert(
          {
            user_id: userId,
            role: targetDbRole,
            assigned_at: new Date().toISOString(),
            revoked_at: null,
          },
          { onConflict: "user_id,role" }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: `Role ${role} updated in database for user`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to update role" }, { status: 500 });
  }
}
