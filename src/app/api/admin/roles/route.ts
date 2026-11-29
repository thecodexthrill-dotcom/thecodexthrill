import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { requireAdminApiContext } from "@/lib/supabase/api-auth";

export const dynamic = "force-dynamic";

const UI_TO_DB_ROLE: Record<string, "platform_admin" | "developer" | "support_staff" | null> = {
  "Platform Admin": "platform_admin",
  platform_admin: "platform_admin",
  Developer: "developer",
  developer: "developer",
  "Support Staff": "support_staff",
  support_staff: "support_staff",
  "No platform role": null,
  "": null,
};

export async function POST(request: NextRequest) {
  const auth = await requireAdminApiContext({
    allowedPlatformRoles: ["platform_admin"],
    requireAal2: true,
  });
  if (!auth.ok) return auth.response;

  const { ctx, supabase } = auth;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = z
    .object({
      userId: z.string().uuid(),
      role: z.string().trim(),
    })
    .safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Valid user UUID and role selection are required." },
      { status: 400 },
    );
  }

  if (parsed.data.role === "Super Admin" || parsed.data.role === "super_admin") {
    return NextResponse.json(
      { error: "Super Admin is a singleton database designation and cannot be assigned here." },
      { status: 403 },
    );
  }

  if (!(parsed.data.role in UI_TO_DB_ROLE)) {
    return NextResponse.json(
      { error: "Unsupported platform role selection." },
      { status: 400 },
    );
  }

  const targetDbRole = UI_TO_DB_ROLE[parsed.data.role];
  if (targetDbRole === "platform_admin" && !ctx.isSuperAdmin) {
    return NextResponse.json(
      { error: "Only the singleton Super Admin may assign the Platform Admin role." },
      { status: 403 },
    );
  }

  const { error } = await supabase.rpc("set_platform_role", {
    p_user_id: parsed.data.userId,
    p_role: targetDbRole,
  });

  if (error) {
    return NextResponse.json(
      {
        error:
          error.message ||
          "Role update rejected by database policy. Ensure target user is confirmed and invited.",
      },
      { status: 400 },
    );
  }

  return NextResponse.json({
    success: true,
    message: targetDbRole
      ? `Platform role updated to ${parsed.data.role}.`
      : "Platform role access revoked.",
  });
}
