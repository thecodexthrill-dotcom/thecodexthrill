import type { Metadata } from "next";
import { CareersPage } from "@/components/pages/CareersPage";

export const metadata: Metadata = {
  title: "Careers & Engineering Collective | TheCodexThrill",
  description: "Join TheCodexThrill high-velocity engineering collective in Agra and Mathura, building mission-critical software, web platforms, and AI agents.",
};

export default function Page() {
  return <CareersPage />;
}
