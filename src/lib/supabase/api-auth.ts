import "server-only";

import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import type { UserRole } from "@/types/company";

export type PlatformDbRole = "super_admin" | "platform_admin" | "developer" | "support_staff";
export type OrgDbRole =
  | "organization_owner"
  | "organization_admin"
  | "project_manager"
  | "client_member";

export interface AuthenticatedWorkspaceContext {
  user: User;
  email: string;
  fullName: string;
  isSuperAdmin: boolean;
  platformRoles: PlatformDbRole[];
  orgRoles: OrgDbRole[];
  orgNames: string[];
  primaryRole: UserRole;
  mfaRequired: boolean;
  mfaVerified: boolean;
  mfaLevel: "aal1" | "aal2";
  hasVerifiedTotp: boolean;
  isRevokedOrBanned: boolean;
}

const DB_ROLE_TO_UI: Record<string, UserRole> = {
  super_admin: "Super Admin",
  platform_admin: "Platform Admin",
  developer: "Developer",
  support_staff: "Support Staff",
  organization_owner: "Organization Owner",
  organization_admin: "Organization Admin",
  project_manager: "Project Manager",
  client_member: "Client Member",
};

export function resolveUiPrimaryRole(
  isSuperAdmin: boolean,
  platformRoles: PlatformDbRole[],
  orgRoles: OrgDbRole[],
): UserRole {
  if (isSuperAdmin) return "Super Admin";
  const platformPriority: PlatformDbRole[] = ["platform_admin", "developer", "support_staff"];
  for (const r of platformPriority) {
    if (platformRoles.includes(r)) return DB_ROLE_TO_UI[r];
  }
  const orgPriority: OrgDbRole[] = [
    "organization_owner",
    "organization_admin",
    "project_manager",
    "client_member",
  ];
  for (const r of orgPriority) {
    if (orgRoles.includes(r)) return DB_ROLE_TO_UI[r];
  }
  return "No platform role";
}

export async function getAuthenticatedWorkspaceContext(): Promise<{
  ctx: AuthenticatedWorkspaceContext | null;
  supabase: Awaited<ReturnType<typeof createClient>>;
}> {
  const supabase = await createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { ctx: null, supabase };
  }

  const userMetadata = (user.user_metadata ?? {}) as Record<string, unknown>;
  const bannedUntil = (user as { banned_until?: string | null }).banned_until;
  const isBanned = Boolean(
    bannedUntil &&
      bannedUntil !== "none" &&
      new Date(bannedUntil).getTime() > Date.now(),
  );
  const isRevokedOrBanned = userMetadata.account_access_revoked === true || isBanned;

  const [
    operationalRes,
    superAdminRes,
    platformRolesRes,
    membershipsRes,
    orgRolesRes,
    profileRes,
    assuranceRes,
    factorsRes,
  ] = await Promise.all([
    supabase.rpc("platform_is_operational"),
    supabase
      .from("platform_super_admin_designation")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("platform_role_assignments")
      .select("role")
      .eq("user_id", user.id)
      .is("revoked_at", null),
    supabase
      .from("organization_memberships")
      .select("organization_id, organizations!inner(name, status)")
      .eq("user_id", user.id)
      .eq("status", "active")
      .eq("organizations.status", "active"),
    supabase
      .from("organization_role_assignments")
      .select("role, organization_id")
      .eq("user_id", user.id)
      .is("revoked_at", null),
    supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle(),
    supabase.auth.mfa.getAuthenticatorAssuranceLevel(),
    supabase.auth.mfa.listFactors(),
  ]);

  const isOperational = operationalRes.data === true;
  const isSuperAdmin = Boolean(isOperational && superAdminRes.data);

  const platformRoles: PlatformDbRole[] = [];
  if (isSuperAdmin) platformRoles.push("super_admin");
  if (isOperational) {
    for (const row of platformRolesRes.data ?? []) {
      if (
        row.role === "platform_admin" ||
        row.role === "developer" ||
        row.role === "support_staff"
      ) {
        if (!platformRoles.includes(row.role)) {
          platformRoles.push(row.role);
        }
      }
    }
  }

  const activeOrgIds = new Set(
    (membershipsRes.data ?? []).map((m) => m.organization_id),
  );
  const orgNames = (membershipsRes.data ?? [])
    .map((m) => {
      const org = m.organizations as unknown as { name?: string } | null;
      return org?.name ?? "";
    })
    .filter(Boolean);

  const orgRoles: OrgDbRole[] = [];
  if (isOperational && activeOrgIds.size > 0) {
    for (const row of orgRolesRes.data ?? []) {
      if (!activeOrgIds.has(row.organization_id)) continue;
      if (
        row.role === "organization_owner" ||
        row.role === "organization_admin" ||
        row.role === "project_manager" ||
        row.role === "client_member"
      ) {
        if (!orgRoles.includes(row.role)) {
          orgRoles.push(row.role);
        }
      }
    }
  }

  const currentLevel =
    assuranceRes.data?.currentLevel === "aal2" ? "aal2" : "aal1";
  const hasVerifiedTotp = Boolean(
    factorsRes.data?.totp?.some((f) => f.status === "verified"),
  );

  const primaryRole = resolveUiPrimaryRole(isSuperAdmin, platformRoles, orgRoles);
  const mfaRequired = Boolean(
    isSuperAdmin ||
      platformRoles.includes("platform_admin") ||
      orgRoles.includes("organization_owner") ||
      orgRoles.includes("organization_admin"),
  );

  const email = (user.email ?? "").trim().toLowerCase();
  const fullName =
    profileRes.data?.display_name?.trim() ||
    (typeof userMetadata.full_name === "string" ? userMetadata.full_name.trim() : "") ||
    (email ? email.split("@")[0] : "User");

  return {
    ctx: {
      user,
      email,
      fullName,
      isSuperAdmin,
      platformRoles,
      orgRoles,
      orgNames,
      primaryRole,
      mfaRequired,
      mfaVerified: currentLevel === "aal2",
      mfaLevel: currentLevel,
      hasVerifiedTotp,
      isRevokedOrBanned,
    },
    supabase,
  };
}

export async function requireAdminApiContext(options?: {
  requireSuperAdmin?: boolean;
  allowedPlatformRoles?: Array<"platform_admin" | "developer" | "support_staff">;
  requireAal2?: boolean;
}): Promise<
  | {
      ok: true;
      ctx: AuthenticatedWorkspaceContext;
      supabase: Awaited<ReturnType<typeof createClient>>;
    }
  | { ok: false; response: NextResponse }
> {
  const { ctx, supabase } = await getAuthenticatedWorkspaceContext();
  if (!ctx) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Authentication required." },
        { status: 401 },
      ),
    };
  }
  if (ctx.isRevokedOrBanned) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Account access has been revoked." },
        { status: 403 },
      ),
    };
  }

  const requireAal2 = options?.requireAal2 ?? true;
  if (requireAal2 && !ctx.mfaVerified) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "AAL2 authenticator MFA verification is required." },
        { status: 403 },
      ),
    };
  }

  if (options?.requireSuperAdmin) {
    if (!ctx.isSuperAdmin) {
      return {
        ok: false,
        response: NextResponse.json(
          { error: "Only the singleton Global Super Admin is authorized for this action." },
          { status: 403 },
        ),
      };
    }
    return { ok: true, ctx, supabase };
  }

  const allowed = options?.allowedPlatformRoles ?? [
    "platform_admin",
    "developer",
    "support_staff",
  ];
  const hasAllowedRole =
    ctx.isSuperAdmin ||
    ctx.platformRoles.some((r) =>
      allowed.includes(r as "platform_admin" | "developer" | "support_staff"),
    );

  if (!hasAllowedRole) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Insufficient platform permissions." },
        { status: 403 },
      ),
    };
  }

  return { ok: true, ctx, supabase };
}
