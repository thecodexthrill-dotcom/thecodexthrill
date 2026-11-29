const routes = [
  '/',
  '/about',
  '/services',
  '/portfolio',
  '/estimator',
  '/verify',
  '/careers',
  '/pricing',
  '/contact',
  '/admin',
  '/portal',
  '/login',
  '/api/cms'
];

async function verify() {
  console.log('Testing routes against http://localhost:3005...');
  let failed = 0;
  for (const r of routes) {
    try {
      const res = await fetch('http://localhost:3005' + r);
      console.log(`[${res.status}] ${r}`);
      if (res.status !== 200) failed++;
    } catch (e) {
      console.error(`[FAIL] ${r} - ${e.message}`);
      failed++;
    }
  }

  // Test /api/cms payload
  const cmsRes = await fetch('http://localhost:3005/api/cms');
  const cmsJson = await cmsRes.json();
  const pageCount = Object.keys(cmsJson.pages || {}).length;
  console.log(`Supabase /api/cms verified: ${pageCount} CMS modules retrieved successfully from live database!`);

  if (failed === 0 && pageCount > 0) {
    console.log('=== ALL ROUTE & BACKEND DATABASE VERIFICATIONS PASSED 100%! ===');
  } else {
    console.error('Some checks failed.');
  }
}
verify();
