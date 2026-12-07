import type { Metadata } from "next";
import { VerificationPage } from "@/components/pages/VerificationPage";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Cryptographic Delivery & Code Warranty Verification",
  "Verify authentic TheCodexThrill India software project deliveries, milestone certificates, repository hashes, and active 6-month SLA code warranties.",
  "/verify",
);

export default function Page() {
  return <VerificationPage />;
}
