import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireAdminApiContext } from "@/lib/supabase/api-auth";
import { resolveAppOrigin } from "@/lib/app-origin";
import { invitationRedirectTo } from "@/lib/supabase/invitation-link";
import {
  invitationEmailFailureMessage,
  safeInvitationEmailCode,
} from "@/lib/supabase/invitation-email-status";
import { safeInvitationListErrorCode } from "@/lib/supabase/invitation-list-status";

export const dynamic = "force-dynamic";

const ROLE_MAP: Record<string, "platform_admin" | "developer" | "support_staff"> = {
  "Platform Admin": "platform_admin",
  platform_admin: "platform_admin",
  Developer: "developer",
  developer: "developer",
  "Support Staff": "support_staff",
  support_staff: "support_staff",
};

export async function POST(request: NextRequest) {
  const auth = await requireAdminApiContext({
    allowedPlatformRoles: ["platform_admin"],
    requireAal2: true,
  });
  if (!auth.ok) return auth.response;

  const { ctx, supabase } = auth;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const action = typeof body.action === "string" ? body.action : "create";

  if (action === "revoke") {
    const idParsed = z.string().uuid().safeParse(body.id);
    if (!idParsed.success) {
      return NextResponse.json({ error: "Valid invitation ID required." }, { status: 400 });
    }
    const { data, error } = await supabase.rpc("revoke_platform_invitation", {
      p_invitation_id: idParsed.data,
    });
    if (error || data !== true) {
      return NextResponse.json(
        {
          error: error
            ? `Failed to revoke invitation (ref ${safeInvitationListErrorCode(error.code)}).`
            : "This invitation is no longer pending.",
        },
        { status: 400 },
      );
    }
    return NextResponse.json({ success: true, message: "Invitation revoked." });
  }

  if (action === "resend") {
    const idParsed = z.string().uuid().safeParse(body.id);
    if (!idParsed.success) {
      return NextResponse.json({ error: "Valid invitation ID required." }, { status: 400 });
    }
    const { data, error } = await supabase.rpc("resend_platform_invitation", {
      p_invitation_id: idParsed.data,
    });
    const invitation = Array.isArray(data)
      ? (data[0] as { id?: string; email?: string; role?: string } | undefined)
      : undefined;
    if (error || !invitation?.id || !invitation.email || !invitation.role) {
      return NextResponse.json(
        { error: "Could not rotate invitation. Verify it is pending or expired." },
        { status: 400 },
      );
    }
    const appBase = resolveAppOrigin(new URL("/", request.url).origin);
    if (!appBase) {
      await supabase.rpc("revoke_platform_invitation", { p_invitation_id: invitation.id });
      return NextResponse.json({ error: "Application origin is not configured." }, { status: 503 });
    }
    let admin;
    try {
      admin = createAdminClient();
    } catch {
      await supabase.rpc("revoke_platform_invitation", { p_invitation_id: invitation.id });
      return NextResponse.json({ error: "Supabase admin credential unavailable." }, { status: 503 });
    }
    const redirectTo = invitationRedirectTo(appBase);
    const { data: resent, error: sendError } = await admin.auth.admin.inviteUserByEmail(
      invitation.email,
      { redirectTo },
    );
    if (sendError) {
      await supabase.rpc("revoke_platform_invitation", { p_invitation_id: invitation.id });
      return NextResponse.json(
        { error: `${invitationEmailFailureMessage(sendError)} The rotated invitation was revoked.` },
        { status: 502 },
      );
    }
    if (resent.user?.id) {
      await supabase.rpc("link_platform_invitation_auth_user", {
        p_invitation_id: invitation.id,
        p_auth_user_id: resent.user.id,
      });
    }
    return NextResponse.json({
      success: true,
      message: `Fresh invitation dispatched to ${invitation.email}.`,
    });
  }

  // Create new platform invitation
  const parsed = z
    .object({
      email: z.string().trim().email().max(320),
      role: z.string().trim().min(1),
    })
    .safeParse({ email: body.email, role: body.role });

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Valid email and authorized platform role are required." },
      { status: 400 },
    );
  }

  if (parsed.data.role === "Super Admin" || parsed.data.role === "super_admin") {
    return NextResponse.json(
      { error: "Super Admin is a singleton designation and cannot be invited via staff invitations." },
      { status: 403 },
    );
  }

  const dbRole = ROLE_MAP[parsed.data.role];
  if (!dbRole) {
    return NextResponse.json(
      {
        error:
          "Only platform roles (Platform Admin, Developer, Support Staff) can be invited here.",
      },
      { status: 400 },
    );
  }

  if (dbRole === "platform_admin" && !ctx.isSuperAdmin) {
    return NextResponse.json(
      { error: "Only the singleton Super Admin may invite a Platform Admin." },
      { status: 403 },
    );
  }

  const appBase = resolveAppOrigin(new URL("/", request.url).origin);
  if (!appBase) {
    return NextResponse.json(
      { error: "Application HTTPS origin is not configured." },
      { status: 503 },
    );
  }

  let admin;
  try {
    admin = createAdminClient();
  } catch {
    return NextResponse.json(
      { error: "Server-only Supabase secret is not configured." },
      { status: 503 },
    );
  }

  for (let page = 1; page <= 50; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
    if (error) {
      return NextResponse.json(
        { error: "Could not check existing Supabase Auth directory." },
        { status: 503 },
      );
    }
    if (
      data.users.some(
        (u) => u.email?.toLowerCase() === parsed.data.email.toLowerCase(),
      )
    ) {
      return NextResponse.json(
        { error: "An Auth account already exists for this email." },
        { status: 409 },
      );
    }
    if (data.users.length < 1000) break;
  }

  const { data: invitationId, error: rpcError } = await supabase.rpc(
    "create_platform_invitation",
    {
      p_email: parsed.data.email,
      p_role: dbRole,
      p_expires_at: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
    },
  );

  if (rpcError || typeof invitationId !== "string") {
    return NextResponse.json(
      {
        error:
          "Invitation could not be created. Ensure no active invitation exists for this email and MFA AAL2 is active.",
      },
      { status: 400 },
    );
  }

  const redirectTo = invitationRedirectTo(appBase);
  const { data: invited, error: inviteError } =
    await admin.auth.admin.inviteUserByEmail(parsed.data.email, { redirectTo });

  if (inviteError) {
    await supabase.rpc("revoke_platform_invitation", {
      p_invitation_id: invitationId,
    });
    console.error("[api.admin.invite] Supabase Auth rejected invitation", {
      code: safeInvitationEmailCode(inviteError.code),
      status: inviteError.status ?? null,
    });
    return NextResponse.json(
      { error: `${invitationEmailFailureMessage(inviteError)} The recorded invitation was revoked.` },
      { status: 502 },
    );
  }

  if (invited.user?.id) {
    await supabase.rpc("link_platform_invitation_auth_user", {
      p_invitation_id: invitationId,
      p_auth_user_id: invited.user.id,
    });
  }

  return NextResponse.json({
    success: true,
    invitationId,
    message: `Invitation dispatched to ${parsed.data.email} for ${dbRole.replaceAll("_", " ")}.`,
  });
}
