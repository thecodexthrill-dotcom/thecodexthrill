// Comprehensive Routing and Link Audit Script
const BASE_URL = "http://localhost:3005";

const testRoutes = [
  // Canonical Pages
  { path: "/", expectedStatus: 200, category: "Public Core" },
  { path: "/about", expectedStatus: 200, category: "Public Core" },
  { path: "/services", expectedStatus: 200, category: "Public Core" },
  { path: "/portfolio", expectedStatus: 200, category: "Public Core" },
  { path: "/blog", expectedStatus: 200, category: "Public Core" },
  { path: "/pricing", expectedStatus: 200, category: "Public Core" },
  { path: "/contact", expectedStatus: 200, category: "Public Core" },
  { path: "/security", expectedStatus: 200, category: "Public Core" },
  { path: "/privacy", expectedStatus: 200, category: "Public Core" },
  { path: "/terms", expectedStatus: 200, category: "Public Core" },

  // Service Slugs
  { path: "/services/web-applications", expectedStatus: 200, category: "Services Dynamic" },
  { path: "/services/mobile-products", expectedStatus: 200, category: "Services Dynamic" },
  { path: "/services/ai-solutions", expectedStatus: 200, category: "Services Dynamic" },
  { path: "/services/cloud-devops", expectedStatus: 200, category: "Services Dynamic" },
  { path: "/services/saas-platforms", expectedStatus: 200, category: "Services Dynamic" },
  { path: "/services/enterprise-software", expectedStatus: 200, category: "Services Dynamic" },

  // Portfolio Slugs
  { path: "/portfolio/apex-capital-engine", expectedStatus: 200, category: "Portfolio Dynamic" },
  { path: "/portfolio/omnistream-ai-hub", expectedStatus: 200, category: "Portfolio Dynamic" },
  { path: "/portfolio/strata-cloud-deploy", expectedStatus: 200, category: "Portfolio Dynamic" },
  { path: "/portfolio/pulse-clinical-field", expectedStatus: 200, category: "Portfolio Dynamic" },

  // Blog Slugs (CMS + Static Fallback)
  { path: "/blog/archi-trust-ui", expectedStatus: 200, category: "Blog CMS" },
  { path: "/blog/start-with-the-workflow", expectedStatus: 200, category: "Blog Static" },
  { path: "/blog/make-ai-useful-and-clear", expectedStatus: 200, category: "Blog Static" },
  { path: "/blog/design-for-the-next-change", expectedStatus: 200, category: "Blog Static" },

  // Trailing Slash Tests
  { path: "/about/", expectedStatus: 200, category: "Trailing Slash" },
  { path: "/services/", expectedStatus: 200, category: "Trailing Slash" },
  { path: "/contact/", expectedStatus: 200, category: "Trailing Slash" },

  // Invalid Routes / 404 Tests
  { path: "/services/invalid-service-xyz", expectedStatus: 404, category: "404 Error Handling" },
  { path: "/portfolio/invalid-project-xyz", expectedStatus: 404, category: "404 Error Handling" },
  { path: "/blog/invalid-article-xyz", expectedStatus: 404, category: "404 Error Handling" },
  { path: "/completely-non-existent-page-12345", expectedStatus: 404, category: "404 Error Handling" },
];

async function checkRoute(entry) {
  const url = `${BASE_URL}${entry.path}`;
  try {
    const res = await fetch(url, { redirect: "manual" });
    const text = await res.text();
    const status = res.status;

    // Detect redirect
    let redirectedTo = null;
    if ([301, 302, 307, 308].includes(status)) {
      redirectedTo = res.headers.get("location");
    }

    const titleMatch = text.match(/<title>(.*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : "No <title>";

    const h1Match = text.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    const h1 = h1Match ? h1Match[1].replace(/<[^>]+>/g, "").trim().replace(/\s+/g, " ") : "No <h1>";

    // Detect error boundary triggers
    const hasErrorBoundary =
      text.includes("Something went wrong") ||
      text.includes("Application error: a client-side exception has occurred");

    // Detect genuine 404 page
    const is404Content =
      text.includes("This page isn’t here") ||
      text.includes("404 · Page not found") ||
      title.toLowerCase().includes("not found");

    // Extract internal links for crawl check
    const linkMatches = [...text.matchAll(/href=["'](\/[^"'#?]*)/g)].map((m) => m[1]);

    const statusMatch =
      entry.expectedStatus === status ||
      (entry.expectedStatus === 200 && [307, 308].includes(status) && redirectedTo) || // trailing slash redirects
      (entry.expectedStatus === 404 && (status === 404 || is404Content));

    return {
      path: entry.path,
      category: entry.category,
      expectedStatus: entry.expectedStatus,
      status,
      redirectedTo,
      title: title.slice(0, 70),
      h1: h1.slice(0, 60),
      hasErrorBoundary,
      is404Content,
      pass: statusMatch && !hasErrorBoundary,
      internalLinks: [...new Set(linkMatches)],
    };
  } catch (err) {
    return {
      path: entry.path,
      category: entry.category,
      expectedStatus: entry.expectedStatus,
      status: "FETCH_ERROR",
      error: err.message,
      pass: false,
      internalLinks: [],
    };
  }
}

async function runAudit() {
  console.log(`Starting Pre-Production Routing Safety Audit against ${BASE_URL}...\n`);

  const results = [];
  const allDiscoveredLinks = new Set();

  for (const entry of testRoutes) {
    const res = await checkRoute(entry);
    results.push(res);
    res.internalLinks.forEach((l) => {
      if (l.startsWith("/") && !l.startsWith("/_next") && !l.startsWith("/api")) {
        allDiscoveredLinks.add(l);
      }
    });

    const statusIcon = res.pass ? "PASS" : "FAIL";
    console.log(
      `[${statusIcon}] ${entry.path.padEnd(42)} Expected: ${entry.expectedStatus} | Actual: ${res.status} | Title: ${res.title}`
    );
    if (!res.pass) {
      console.error(`       Details: ErrorBoundary=${res.hasErrorBoundary}, 404UI=${res.is404Content}, Redirect=${res.redirectedTo}`);
    }
  }

  console.log("\nAuditing Discovered Internal Navigation Links...");
  const brokenLinks = [];
  for (const link of allDiscoveredLinks) {
    try {
      const res = await fetch(`${BASE_URL}${link}`, { method: "HEAD", redirect: "manual" });
      if (res.status >= 400) {
        brokenLinks.push({ link, status: res.status });
        console.log(`  [BROKEN LINK] ${link} returned status ${res.status}`);
      }
    } catch (e) {
      brokenLinks.push({ link, error: e.message });
      console.log(`  [LINK ERROR] ${link} fetch failed: ${e.message}`);
    }
  }

  if (brokenLinks.length === 0) {
    console.log(`  ✓ All ${allDiscoveredLinks.size} discovered internal links resolve successfully (0 broken links).`);
  }

  const passedCount = results.filter((r) => r.pass).length;
  console.log(`\n==================================================`);
  console.log(`Summary: ${passedCount}/${results.length} route tests passed.`);
  console.log(`Discovered Internal Links Verified: ${allDiscoveredLinks.size} (Broken: ${brokenLinks.length})`);
  console.log(`==================================================\n`);

  // Write JSON artifact for report generation
  const fs = await import("fs");
  fs.writeFileSync(
    "docs/reports/routing-audit-results.json",
    JSON.stringify({ results, brokenLinks, totalRoutes: results.length, passedCount }, null, 2)
  );
}

runAudit();

