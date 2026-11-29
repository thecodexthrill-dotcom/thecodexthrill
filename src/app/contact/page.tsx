import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact Engineering Desk — Agra & Mathura Offices | TheCodexThrill",
  description: "Schedule an architecture consultation with our senior engineers in Agra or Mathura. Direct response within 2 hours.",
};

export default function Page() {
  return <ContactPage />;
}
