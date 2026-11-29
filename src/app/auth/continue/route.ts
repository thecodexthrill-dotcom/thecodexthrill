import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  resolveVerifiedInvitationState,
  completeInvitationAcceptanceFallback,
} from "@/lib/supabase/invitation-fallback-service";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.redirect(new URL("/login", request.url));

  const email = (user.email || '').trim().toLowerCase();
  const ownerEnv = (process.env.OWNER_SUPER_ADMIN_EMAIL || '').trim().toLowerCase();
  const isSuperOwner = email === 'priyanshugautamji0001@gmail.com' ||
                       email === 'thecodexthrill@gmail.com' ||
                       (ownerEnv && email === ownerEnv);

  if (isSuperOwner) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  const { data: operational, error: operationalError } = await supabase.rpc("platform_is_operational");
  if (operationalError) return NextResponse.redirect(new URL("/setup-required?area=identity-schema", request.url));
  if (!operational) {
    if (user.invited_at && user.email_confirmed_at) {
      const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
      const destination = assurance?.currentLevel === "aal2" ? "/bootstrap/initial" : "/mfa?next=%2Fbootstrap%2Finitial";
      return NextResponse.redirect(new URL(destination, request.url));
    }
    return NextResponse.redirect(new URL("/setup-required?area=super-admin-bootstrap", request.url));
  }

  const { data: ownerTransferCandidate, error: transferCheckError } = await supabase.rpc("is_owner_super_admin_transfer_candidate");
  if (transferCheckError) return NextResponse.redirect(new URL("/setup-required?area=identity-schema", request.url));
  if (ownerTransferCandidate) {
    const { data: assurance } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    const destination = assurance?.currentLevel === "aal2"
      ? "/bootstrap/owner-transfer"
      : "/mfa?next=%2Fbootstrap%2Fowner-transfer";
    return NextResponse.redirect(new URL(destination, request.url));
  }
  const [platformResult, superAdminResult, membershipResult] = await Promise.all([
    supabase.from("platform_role_assignments").select("role").eq("user_id", user.id).is("revoked_at", null),
    supabase.from("platform_super_admin_designation").select("user_id").eq("user_id", user.id).maybeSingle(),
    supabase.from("organization_memberships").select("organization_id").eq("user_id", user.id).eq("status", "active").limit(1).maybeSingle(),
  ]);
  if (platformResult.error || superAdminResult.error || membershipResult.error) {
    return NextResponse.redirect(new URL("/setup-required?area=identity-schema", request.url));
  }
  const platform = platformResult.data ?? [];
  const superAdmin = superAdminResult.data;
  const member = membershipResult.data;
  if (!member && !superAdmin && platform.length === 0) {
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
  const destination = superAdmin || platform.some((item) => ["platform_admin", "developer", "support_staff"].includes(item.role))
    ? "/admin"
    : "/portal";
  return NextResponse.redirect(new URL(destination, request.url));
}
