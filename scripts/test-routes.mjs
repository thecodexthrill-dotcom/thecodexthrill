const routes = [
  "/",
  "/about",
  "/services",
  "/services/web-applications",
  "/services/mobile-products",
  "/services/ai-solutions",
  "/services/cloud-devops",
  "/services/saas-platforms",
  "/services/enterprise-software",
  "/services/invalid-service-xyz",
  "/portfolio",
  "/portfolio/apex-capital-engine",
  "/portfolio/omnistream-ai-hub",
  "/portfolio/strata-cloud-deploy",
  "/portfolio/pulse-clinical-field",
  "/portfolio/invalid-project-xyz",
  "/blog",
  "/blog/start-with-the-workflow",
  "/blog/make-ai-useful-and-clear",
  "/blog/design-for-the-next-change",
  "/blog/invalid-blog-xyz",
  "/pricing",
  "/contact",
  "/security",
  "/privacy",
  "/terms",
];

async function checkRoute(path) {
  try {
    const res = await fetch(`http://localhost:3005${path}`);
    const text = await res.text();
    const titleMatch = text.match(/<title>(.*?)<\/title>/);
    const title = titleMatch ? titleMatch[1] : "No title";
    const is404Page = res.status === 404 || title.toLowerCase().includes("not found");
    return {
      path,
      status: res.status,
      is404Page,
      title: title.slice(0, 60),
    };
  } catch (err) {
    return {
      path,
      status: "ERROR",
      error: err.message,
    };
  }
}

async function main() {
  console.log("Checking routes against http://localhost:3005...");
  const results = [];
  for (const r of routes) {
    const res = await checkRoute(r);
    results.push(res);
    console.log(
      `${res.status} | 404UI: ${res.is404Page ? "YES" : "NO "} | ${res.path} -> ${res.title || res.error}`
    );
  }
}

main();
