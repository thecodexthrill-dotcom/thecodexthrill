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

test("super admin workspace operational modules are strictly database-backed with zero fake initial rows", () => {
  const initialData = read("src/data/companyInitialData.ts");
  const emptyArrays = [
    "initialLeads",
    "initialClients",
    "initialProjects",
    "initialTasks",
    "initialNotifications",
    "initialInvoices",
    "initialSupportTickets",
    "initialBlogArticles",
    "initialFiles",
    "initialUsers",
    "initialInvitations",
    "initialAuditLogs",
  ];
  for (const name of emptyArrays) {
    assert.match(
      initialData,
      new RegExp(`export const ${name}:\\s*[A-Za-z]+\\[\\]\\s*=\\s*\\[\\];`),
      `${name} must initialize as an empty array so no fake data leaks into /admin`,
    );
  }
  assert.doesNotMatch(initialData, /The Hyzinea|Jems Mkt|subheshgautam2904@gmail\.com/i);

  const workspaceRoute = read("src/app/api/admin/workspace/route.ts");
  assert.match(workspaceRoute, /requireAdminApiContext/);
  assert.match(workspaceRoute, /requireSuperAdmin:\s*!isPersonalNotificationAction/);
  assert.match(workspaceRoute, /requireAal2:\s*!isPersonalNotificationAction/);
  for (const table of [
    "platform_sales_leads",
    "organizations",
    "tenant_projects",
    "tenant_tasks",
    "tenant_invoices",
    "support_tickets",
    "user_notifications",
    "tenant_documents",
    "cms_media",
    "cms_posts",
    "cms_case_studies",
    "cms_services",
    "cms_hero_slides",
    "cms_tech_stack",
    "audit_events",
    "platform_super_admin_designation",
  ]) {
    assert.match(workspaceRoute, new RegExp(`["']${table}["']`), `workspace must query ${table}`);
  }

  const leadsRoute = read("src/app/api/leads/route.ts");
  assert.match(leadsRoute, /from\("platform_sales_leads"\)/);
  assert.match(leadsRoute, /from\("platform_super_admin_designation"\)/);
  assert.match(leadsRoute, /from\("user_notifications"\)/);
  assert.doesNotMatch(leadsRoute, /from\("sales_leads"\)/);

  const adminUi = read("src/components/pages/AdminPage.tsx");
  assert.doesNotMatch(adminUi, /95% avg prog|99\.8%|1\.4 Hours|1,420\/hr|28 Tables RLS/i);
  assert.doesNotMatch(adminUi, /subheshgautam2904@gmail\.com|useState\(['"]The Hyzinea['"]\)/i);
});

test("OAuth errors do not hijack to /reset-password, Realtime channels stay isolated, and public CMS pages avoid static contact strings", () => {
  const authCallback = read("src/lib/supabase/auth-callback.ts");
  assert.doesNotMatch(authCallback, /otpType === "recovery" \|\| hasAuthError/);

  const contextSrc = read("src/context/CompanyContext.tsx");
  assert.doesNotMatch(contextSrc, /clean === '\/login' \|\| clean === '\/reset-password'/);
  assert.match(contextSrc, /legacyAliasPaths/);

  const storageSrc = read("src/services/supabaseStorageService.ts");
  assert.doesNotMatch(storageSrc, /\.channel\("public:cms_pages_realtime"\)/);

  const aboutUi = read("src/components/pages/AboutPage.tsx");
  assert.match(aboutUi, /aboutContent\.headline/);
  assert.match(aboutUi, /aboutContent\.badge/);
  assert.doesNotMatch(aboutUi, /mathura\.office@thecodexthrill\.com/);

  const portalUi = read("src/components/pages/PortalPage.tsx");
  assert.doesNotMatch(portalUi, /\+91 99176 70047|support@thecodexthrill\.com/);
});

test("India-first SEO, WCAG 2.1 accessibility landmarks, and dynamic DB-backed dev features are wired", () => {
  const layoutSrc = read("src/app/layout.tsx");
  assert.match(layoutSrc, /"geo\.region":\s*"IN"/);
  assert.match(layoutSrc, /"addressCountry":\s*"IN"/);
  assert.match(layoutSrc, /SearchAction/);
  assert.match(layoutSrc, /\/verify\?code=/);
  assert.doesNotMatch(layoutSrc, /"geo\.region":\s*"IN-UP"/);

  const sitemapSrc = read("src/app/sitemap.ts");
  assert.match(sitemapSrc, /"\/estimator"/);
  assert.match(sitemapSrc, /"\/verify"/);
  assert.match(sitemapSrc, /"\/careers"/);

  const shellSrc = read("src/components/layout/TheCodexThrillApp.tsx");
  assert.match(shellSrc, /Skip to main content/);
  assert.match(shellSrc, /id="main-content"/);

  const homeSrc = read("src/components/pages/HomePage.tsx");
  assert.match(homeSrc, /processSteps/);
  assert.match(homeSrc, /faqs\s*\n?\s*\.filter/);
  assert.match(homeSrc, /industries\s*\n?\s*\.filter/);
  assert.match(homeSrc, /aria-expanded=\{isOpen\}/);
  assert.doesNotMatch(homeSrc, /What makes TheCodexThrill Agra & Mathura/);
  assert.doesNotMatch(homeSrc, /images\.unsplash\.com/);

  const cmsRoute = read("src/app/api/cms/route.ts");
  assert.match(cmsRoute, /"process-steps"/);
  assert.match(cmsRoute, /"faqs"/);
  assert.match(cmsRoute, /"industries"/);
  assert.match(cmsRoute, /from\("cms_process_steps"\)/);
  assert.match(cmsRoute, /from\("cms_faqs"\)/);
  assert.match(cmsRoute, /from\("cms_industries"\)/);
  assert.doesNotMatch(cmsRoute, /!Array\.isArray\(pages\["hero-slides"\]\)/);

  const workspaceRoute = read("src/app/api/admin/workspace/route.ts");
  assert.match(workspaceRoute, /case "process_step\.create":/);
  assert.match(workspaceRoute, /case "industry\.create":/);
  assert.match(workspaceRoute, /case "faq\.create":/);
  assert.match(workspaceRoute, /case "verification\.create":/);

  const usersRoute = read("src/app/api/admin/users/route.ts");
  assert.match(usersRoute, /action: z\.literal\("update_profile"\)/);

  const adminUi = read("src/components/pages/AdminPage.tsx");
  assert.match(adminUi, /max-h-\[90dvh\] overflow-y-auto/);
  assert.match(adminUi, /MODAL: EDIT TEAM MEMBER/);

  const verifyRoute = read("src/app/api/verify/route.ts");
  assert.match(verifyRoute, /from\("cms_pages"\)/);

  const verifyPage = read("src/components/pages/VerificationPage.tsx");
  assert.match(verifyPage, /\/api\/verify\?code=/);

  const rootPage = read("src/app/page.tsx");
  assert.doesNotMatch(rootPage, /Agra & Mathura/);
  assert.match(rootPage, /getHowToStructuredData/);
  assert.match(rootPage, /getServiceCatalogStructuredData/);
  assert.match(rootPage, /getPublicCmsPagesSnapshot/);
  assert.match(rootPage, /force-dynamic/);

  const snapshotLib = read("src/lib/cms-public-snapshot.ts");
  assert.match(snapshotLib, /hero_content/);
  assert.match(snapshotLib, /cms_hero_slides/);

  const contextSrc2 = read("src/context/CompanyContext.tsx");
  assert.doesNotMatch(contextSrc2, /companyStorageService\.getHeroSlides\(\)/);
  assert.doesNotMatch(contextSrc2, /companyStorageService\.getHero\(\)/);

  const robotsSrc = read("src/app/robots.ts");
  assert.match(robotsSrc, /PerplexityBot/);
  assert.match(robotsSrc, /OAI-SearchBot/);
  assert.match(robotsSrc, /\/llms\.txt/);

  const llmsRoute = read("src/app/llms.txt/route.ts");
  assert.match(llmsRoute, /getPublishedServices/);
  assert.match(llmsRoute, /getPublishedFaqs/);
});
