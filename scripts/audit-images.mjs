// Image and Asset Audit Script
const BASE_URL = 'http://localhost:3005';
const routes = [
  '/', '/about', '/services', '/portfolio', '/blog', '/pricing', '/contact', '/security',
  '/services/web-applications', '/services/ai-solutions',
  '/portfolio/apex-capital-engine', '/portfolio/omnistream-ai-hub',
  '/blog/archi-trust-ui', '/blog/start-with-the-workflow'
];

async function checkImages() {
  console.log("Starting Image and Media Audit across core public routes...");
  const discoveredImages = [];
  
  for (const r of routes) {
    try {
      const res = await fetch(BASE_URL + r);
      const html = await res.text();
      const matches = [...html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)];
      for (const m of matches) {
        const decodedSrc = m[1].replace(/&amp;/g, "&");
        discoveredImages.push({ route: r, src: decodedSrc });
      }
    } catch (e) {
      console.error(`Failed to fetch route ${r}:`, e.message);
    }
  }

  console.log(`Discovered ${discoveredImages.length} <img> tags across public routes.`);
  
  const uniqueSrcs = [...new Set(discoveredImages.map(d => d.src))];
  console.log(`Unique image sources to verify: ${uniqueSrcs.length}`);
  
  const broken = [];
  for (const src of uniqueSrcs) {
    let url = src;
    if (url.startsWith('/')) {
      url = BASE_URL + url;
    }
    
    // Ignore data: URIs or blob: URIs
    if (url.startsWith('data:') || url.startsWith('blob:')) continue;

    try {
      const res = await fetch(url, { method: 'HEAD' });
      const status = res.status;
      if (status >= 400) {
        console.warn(`[BROKEN IMAGE] ${src} -> Status ${status}`);
        broken.push({ src, status });
      } else {
        console.log(`[OK] ${src} -> Status ${status}`);
      }
    } catch (e) {
      console.warn(`[FETCH ERROR] ${src} -> ${e.message}`);
      broken.push({ src, error: e.message });
    }
  }

  console.log(`\nImage Audit Result: Total unique: ${uniqueSrcs.length}, Broken: ${broken.length}`);
}

checkImages();
