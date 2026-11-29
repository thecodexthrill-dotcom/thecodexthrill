import fs from "fs";

async function inspectLive() {
  console.log("Fetching live site https://thecodexthrill.com ...");
  const res = await fetch("https://thecodexthrill.com/", {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    },
  });
  console.log("Status:", res.status);
  console.log("Headers:", Object.fromEntries(res.headers.entries()));
  const html = await res.text();
  console.log("HTML length:", html.length);
  fs.writeFileSync("scripts/live-site.html", html);
  console.log("Saved live-site.html. First 1000 chars:\n", html.slice(0, 1000));
}

inspectLive().catch(console.error);
