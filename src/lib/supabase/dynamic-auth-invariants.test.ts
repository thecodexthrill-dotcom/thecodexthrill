import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) =>
  readFileSync(path, "utf8").replace(String.fromCharCode(0xfeff), "");

test("auth and RBAC layers contain zero hardcoded emails or static user/role bypasses", () => {
  const authFiles = [
    "src/app/auth/continue/route.ts",
    "src/app/api/auth/session/route.ts",
    "src/app/api/admin/users/route.ts",
    "src/app/api/admin/invite/route.ts",
    "src/app/api/admin/roles/route.ts",
    "src/app/api/bootstrap/initial/route.ts",
    "src/app/api/bootstrap/owner-transfer/route.ts",
    "src/lib/supabase/api-auth.ts",
    "src/context/CompanyContext.tsx",
    "src/services/companyStorageService.ts",
  ];

  for (const file of authFiles) {
    const content = read(file);
    assert.doesNotMatch(
      content,
      /priyanshugautamji0001@gmail\.com/i,
      `${file} must not hardcode owner email`,
    );
    assert.doesNotMatch(
      content,
      /thecodexthrill@gmail\.com/i,
      `${file} must not hardcode company notification email in auth/RBAC`,
    );
  }

  const contextSrc = read("src/context/CompanyContext.tsx");
  assert.doesNotMatch(contextSrc, /\bloginAsUser\b/);
  assert.doesNotMatch(contextSrc, /\bswitchRole\b/);
  assert.doesNotMatch(contextSrc, /\bisSuperAdminEmail\b/);
  assert.match(contextSrc, /fetch\(['"]\/api\/auth\/session['"]/);
  assert.match(contextSrc, /fetch\(['"]\/api\/admin\/users['"]/);

  const storageSrc = read("src/services/companyStorageService.ts");
  assert.doesNotMatch(storageSrc, /getCurrentUser|saveCurrentUser|getUsers|saveUsers|getInvitations|saveInvitations/);

  const initialData = read("src/data/companyInitialData.ts");
  assert.match(initialData, /export const initialUsers:\s*UserProfile\[\]\s*=\s*\[\];/);
  assert.match(initialData, /export const initialInvitations:\s*InvitationRecord\[\]\s*=\s*\[\];/);
});

test("admin, portal, CMS, and RBAC APIs enforce database-backed Super Admin and AAL2 MFA", () => {
  const adminPage = read("src/app/admin/[[...section]]/page.tsx");
  const portalPage = read("src/app/portal/[[...section]]/page.tsx");
  assert.match(adminPage, /requireWorkspace\("admin",\s*section\)/);
  assert.match(portalPage, /requireWorkspace\("portal",\s*section\)/);

  const cmsRoute = read("src/app/api/cms/route.ts");
  assert.match(cmsRoute, /requireAdminApiContext\(\{\s*requireSuperAdmin:\s*true,\s*requireAal2:\s*true/);
  assert.match(cmsRoute, /ADMIN_CMS_SLUGS/);

  const rolesRoute = read("src/app/api/admin/roles/route.ts");
  assert.match(rolesRoute, /requireAdminApiContext/);
  assert.match(rolesRoute, /set_platform_role/);
  assert.match(rolesRoute, /role === "Super Admin"/);

  const inviteRoute = read("src/app/api/admin/invite/route.ts");
  assert.match(inviteRoute, /create_platform_invitation/);
  assert.match(inviteRoute, /ctx\.isSuperAdmin/);

  const usersRoute = read("src/app/api/admin/users/route.ts");
  assert.match(usersRoute, /loadSuperAdminUserDirectory/);
  assert.match(usersRoute, /requireSuperAdmin:\s*true/);
});
