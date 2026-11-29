import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About TheCodexThrill — #1 Software & IT Company in Agra & Mathura",
  description: "TheCodexThrill operates dual engineering hubs in Agra (Global Head Office) and Mathura (Regional AI Lab), delivering mission-critical enterprise platforms.",
};

export default function Page() {
  return <AboutPage />;
}
