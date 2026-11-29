import { NextResponse } from "next/server";
import { getAuthenticatedWorkspaceContext } from "@/lib/supabase/api-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { ctx } = await getAuthenticatedWorkspaceContext();

  if (!ctx || ctx.isRevokedOrBanned) {
    return NextResponse.json(
      { authenticated: false, user: null },
      { headers: { "cache-control": "no-store" } },
    );
  }

  return NextResponse.json(
    {
      authenticated: true,
      user: {
        id: ctx.user.id,
        email: ctx.email,
        fullName: ctx.fullName,
        role: ctx.primaryRole,
        isSuperAdmin: ctx.isSuperAdmin,
        platformRoles: ctx.platformRoles,
        orgRoles: ctx.orgRoles,
        orgName: ctx.orgNames[0] ?? undefined,
        mfaRequired: ctx.mfaRequired,
        mfaVerified: ctx.mfaVerified,
        mfaLevel: ctx.mfaLevel,
        hasVerifiedTotp: ctx.hasVerifiedTotp,
        createdAt: (ctx.user.created_at || new Date().toISOString()).substring(0, 10),
      },
    },
    { headers: { "cache-control": "no-store" } },
  );
}
