import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Contact India Engineering Desk",
  "Schedule an architecture consultation with TheCodexThrill's senior software engineers in India for custom web, mobile app, CRM, and AI projects.",
  "/contact",
);

export default function Page() {
  return <ContactPage />;
}
