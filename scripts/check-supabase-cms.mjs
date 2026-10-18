import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";

// Read .env.local
const envContent = readFileSync(".env.local", "utf8");
const env = {};
for (const line of envContent.split("\n")) {
  const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (match) {
    let val = match[2] || "";
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    env[match[1]] = val;
  }
}

const key = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, key);

async function check() {
  console.log("Checking Supabase CMS tables...");
  const pages = await supabase.from("cms_pages").select("slug, title, status");
  console.log("cms_pages:", pages.data, "error:", pages.error?.message);

  const posts = await supabase.from("cms_posts").select("slug, title, status");
  console.log("cms_posts:", posts.data, "error:", posts.error?.message);

  const services = await supabase.from("cms_services").select("slug, title, status");
  console.log("cms_services:", services.data, "error:", services.error?.message);

  const cases = await supabase.from("cms_case_studies").select("slug, title, status");
  console.log("cms_case_studies:", cases.data, "error:", cases.error?.message);
}

check();
