import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site-origin";

const DISALLOWED_PATHS = [
  "/admin",
  "/portal",
  "/api",
  "/auth",
  "/bootstrap",
  "/login",
  "/forgot-password",
  "/reset-password",
  "/invite",
  "/mfa",
  "/setup-required",
  "/access-denied",
  "/access-pending",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/llms.txt"],
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "Google-Extended",
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot",
        ],
        allow: ["/", "/llms.txt"],
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: new URL("/sitemap.xml", SITE_ORIGIN).toString(),
    host: SITE_ORIGIN,
  };
}