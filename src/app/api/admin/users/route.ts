import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { requireAdminApiContext } from "@/lib/supabase/api-auth";
import { reconstructPlatformInvitationsFromAudit } from "@/lib/supabase/invitation-fallback-service";
import {
  loadSuperAdminUserDirectory,
  permanentlyDeleteSupabaseAuthUser,
  restoreUserWorkspaceAccess,
  revokeUserWorkspaceAccess,
  type PlatformInvitationRpcRow,
} from "@/lib/supabase/user-management-service";

export const dynamic = "force-dynamic";

export async function GET() {
  const auth = await requireAdminApiContext({
    allowedPlatformRoles: ["platform_admin"],
    requireAal2: true,
  });
  if (!auth.ok) return auth.response;

  const { ctx, supabase } = auth;
  const { data: invitesData, error: invitesErr } = await supabase.rpc(
    "list_platform_invitations",
  );

  let invitations: PlatformInvitationRpcRow[] = Array.isArray(invitesData)
    ? (invitesData as PlatformInvitationRpcRow[])
    : [];

  if (invitesErr?.code === "42702") {
    invitations = await reconstructPlatformInvitationsFromAudit({
      roles: ctx.platformRoles,
    });
  }

  const directory = await loadSuperAdminUserDirectory({
    actorUserId: ctx.user.id,
    actorCurrentAal: ctx.mfaLevel,
    invitations,
  });

  if (directory.error) {
    return NextResponse.json(
      { error: directory.error, users: [], invitations },
      { status: 503, headers: { "cache-control": "no-store" } },
    );
  }

  return NextResponse.json(
    {
      users: directory.users,
      invitations,
      actorIsSuperAdmin: ctx.isSuperAdmin,
    },
    { headers: { "cache-control": "no-store" } },
  );
}

const mutationSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("revoke"),
    targetUserId: z.string().uuid(),
    reason: z.string().trim().max(280).optional(),
  }),
  z.object({
    action: z.literal("restore"),
    targetUserId: z.string().uuid(),
  }),
  z.object({
    action: z.literal("delete"),
    targetUserId: z.string().uuid(),
    confirmationEmail: z.string().trim().email().max(320),
    typedConfirmation: z.string().trim().min(3).max(340),
  }),
]);

export async function POST(request: NextRequest) {
  const auth = await requireAdminApiContext({
    requireSuperAdmin: true,
    requireAal2: true,
  });
  if (!auth.ok) return auth.response;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = mutationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid user management request." },
      { status: 400 },
    );
  }

  const { ctx, supabase } = auth;
  const payload = parsed.data;

  if (payload.action === "revoke") {
    const res = await revokeUserWorkspaceAccess({
      actorUserId: ctx.user.id,
      actorRoles: ctx.platformRoles,
      actorMfaLevel: ctx.mfaLevel,
      targetUserId: payload.targetUserId,
      reason: payload.reason,
      userSupabaseClient: supabase,
    });
    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  }

  if (payload.action === "restore") {
    const res = await restoreUserWorkspaceAccess({
      actorUserId: ctx.user.id,
      actorRoles: ctx.platformRoles,
      actorMfaLevel: ctx.mfaLevel,
      targetUserId: payload.targetUserId,
    });
    return NextResponse.json(res, { status: res.ok ? 200 : 400 });
  }

  const res = await permanentlyDeleteSupabaseAuthUser({
    actorUserId: ctx.user.id,
    actorRoles: ctx.platformRoles,
    actorMfaLevel: ctx.mfaLevel,
    targetUserId: payload.targetUserId,
    confirmationEmail: payload.confirmationEmail,
    typedConfirmation: payload.typedConfirmation,
    userSupabaseClient: supabase,
  });

  return NextResponse.json(res, { status: res.ok ? 200 : 400 });
}
