// Functional and Security Audit Script
const BASE_URL = "http://localhost:3005";

async function testAuthRedirects() {
  console.log("1. Testing Auth & Protected Route Redirects...");
  const protectedRoutes = [
    "/admin",
    "/portal",
    "/account/security",
  ];

  const results = [];
  for (const route of protectedRoutes) {
    try {
      const res = await fetch(`${BASE_URL}${route}`, { redirect: "manual" });
      const location = res.headers.get("location");
      const isRedirect = [302, 303, 307, 308].includes(res.status);
      const redirectsToLogin = location && location.includes("/login");
      console.log(`  Route: ${route.padEnd(20)} Status: ${res.status} | Redirect: ${location}`);
      results.push({ route, status: res.status, location, pass: isRedirect && redirectsToLogin });
    } catch (e) {
      results.push({ route, status: "ERROR", error: e.message, pass: false });
    }
  }
  return results;
}

async function testContactForm() {
  console.log("\n2. Testing Contact Form Elements & Security...");
  try {
    const res = await fetch(`${BASE_URL}/contact`);
    const html = await res.text();
    const hasForm = html.includes("<form") || html.includes("contact-form");
    const hasEmailField = html.includes('type="email"') || html.includes('name="email"');
    const hasNameField = html.includes('name="name"') || html.includes('name="fullName"');
    const hasMessageField = html.includes('<textarea') || html.includes('name="message"');
    const hasSubmitButton = html.includes('type="submit"');

    console.log(`  Contact Form detected: ${hasForm}`);
    console.log(`  Email input: ${hasEmailField}`);
    console.log(`  Name input: ${hasNameField}`);
    console.log(`  Message textarea: ${hasMessageField}`);
    console.log(`  Submit button: ${hasSubmitButton}`);

    return {
      hasForm,
      hasEmailField,
      hasNameField,
      hasMessageField,
      hasSubmitButton,
      pass: hasEmailField && hasMessageField && hasSubmitButton,
    };
  } catch (e) {
    return { pass: false, error: e.message };
  }
}

async function testSecurityHeaders() {
  console.log("\n3. Testing Security Response Headers...");
  try {
    const res = await fetch(`${BASE_URL}/`);
    const headers = {};
    const securityHeaderKeys = [
      "x-frame-options",
      "x-content-type-options",
      "referrer-policy",
      "strict-transport-security",
      "content-security-policy",
      "permissions-policy",
      "cache-control",
    ];

    for (const key of securityHeaderKeys) {
      headers[key] = res.headers.get(key) || "NOT SET";
      console.log(`  ${key.padEnd(30)}: ${headers[key]}`);
    }

    return headers;
  } catch (e) {
    return { error: e.message };
  }
}

async function main() {
  const authResults = await testAuthRedirects();
  const contactResults = await testContactForm();
  const securityHeaders = await testSecurityHeaders();

  const fs = await import("fs");
  fs.writeFileSync(
    "docs/reports/functional-audit-results.json",
    JSON.stringify({ authResults, contactResults, securityHeaders }, null, 2)
  );
  console.log("\n✓ Functional audit results saved to docs/reports/functional-audit-results.json");
}

main();

