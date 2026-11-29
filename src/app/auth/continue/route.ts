import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  resolveVerifiedInvitationState,
  completeInvitationAcceptanceFallback,
} from "@/lib/supabase/invitation-fallback-service";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(new URL("/login", request.url));

  const userMetadata = (user.user_metadata ?? {}) as Record<string, unknown>;
  const bannedUntil = (user as { banned_until?: string | null }).banned_until;
  const isBanned = Boolean(
    bannedUntil &&
      bannedUntil !== "none" &&
      new Date(bannedUntil).getTime() > Date.now(),
  );
  if (userMetadata.account_access_revoked === true || isBanned) {
    return NextResponse.redirect(new URL("/access-denied", request.url));
  }

  const { data: operational, error: operationalError } = await supabase.rpc("platform_is_operational");
  if (operationalError) {
    return NextResponse.redirect(new URL("/setup-required?area=identity-schema", request.url));
  }
  if (!operational) {
    if (user.invited_at && user.email_confirmed_at) {
      const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      const destination =
        assurance?.currentLevel === "aal2" ? "/bootstrap/initial" : "/mfa?next=%2Fbootstrap%2Finitial";
      return NextResponse.redirect(new URL(destination, request.url));
    }
    return NextResponse.redirect(new URL("/setup-required?area=super-admin-bootstrap", request.url));
  }

  const { data: ownerTransferCandidate, error: transferCheckError } = await supabase.rpc(
    "is_owner_super_admin_transfer_candidate",
  );
  if (transferCheckError) {
    return NextResponse.redirect(new URL("/setup-required?area=identity-schema", request.url));
  }
  if (ownerTransferCandidate) {
    const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    const destination =
      assurance?.currentLevel === "aal2"
        ? "/bootstrap/owner-transfer"
        : "/mfa?next=%2Fbootstrap%2Fowner-transfer";
    return NextResponse.redirect(new URL(destination, request.url));
  }

  const [platformResult, superAdminResult, membershipResult, orgRolesResult] = await Promise.all([
    supabase.from("platform_role_assignments").select("role").eq("user_id", user.id).is("revoked_at", null),
    supabase.from("platform_super_admin_designation").select("user_id").eq("user_id", user.id).maybeSingle(),
    supabase
      .from("organization_memberships")
      .select("organization_id")
      .eq("user_id", user.id)
      .eq("status", "active")
      .limit(1)
      .maybeSingle(),
    supabase
      .from("organization_role_assignments")
      .select("role")
      .eq("user_id", user.id)
      .is("revoked_at", null),
  ]);

  if (
    platformResult.error ||
    superAdminResult.error ||
    membershipResult.error ||
    orgRolesResult.error
  ) {
    return NextResponse.redirect(new URL("/setup-required?area=identity-schema", request.url));
  }

  const platform = platformResult.data ?? [];
  const superAdmin = superAdminResult.data;
  const member = membershipResult.data;
  const orgRoles = orgRolesResult.data ?? [];

  const isAdmin = Boolean(
    superAdmin ||
      platform.some((item) =>
        ["platform_admin", "developer", "support_staff"].includes(item.role),
      ),
  );

  if (!member && !isAdmin) {
    if (user.invited_at && user.email) {
      try {
        const fallbackState = await resolveVerifiedInvitationState({
          userId: user.id,
          rpcStatus: null,
        });
        if (
          fallbackState.invitationVerified &&
          fallbackState.organizationId &&
          fallbackState.source === "organization_invite_fallback"
        ) {
          const res = await completeInvitationAcceptanceFallback({
            userId: user.id,
            fallbackState,
          });
          if (res.ok) {
            return NextResponse.redirect(new URL("/portal", request.url));
          }
        }
      } catch (err) {
        console.error("[auth.continue] Client auto-reconciliation deferred", err);
      }
    }
    const isInvitedClient = Boolean(user.invited_at);
    const pendingPath = isInvitedClient ? "/access-pending?type=client_provisioning" : "/access-pending";
    return NextResponse.redirect(new URL(pendingPath, request.url));
  }

  const destination = isAdmin ? "/admin" : "/portal";
  const isPrivileged = Boolean(
    superAdmin ||
      platform.some((item) => item.role === "platform_admin") ||
      orgRoles.some((item) => ["organization_owner", "organization_admin"].includes(item.role)),
  );

  if (isPrivileged) {
    const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assurance?.currentLevel !== "aal2") {
      return NextResponse.redirect(
        new URL(`/mfa?next=${encodeURIComponent(destination)}`, request.url),
      );
    }
  }

  return NextResponse.redirect(new URL(destination, request.url));
}
