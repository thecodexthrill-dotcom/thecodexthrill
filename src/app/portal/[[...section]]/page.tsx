import type { Metadata } from "next";
import { PortalPage } from "@/components/pages/PortalPage";
import { requireWorkspace } from "@/lib/supabase/access";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Client Portal & Delivery Hub | TheCodexThrill",
  robots: { index: false, follow: false },
};

export default async function Page({
  params,
}: {
  params: Promise<{ section?: string[] }>;
}) {
  const { section = [] } = await params;
  await requireWorkspace("portal", section);
  return <PortalPage />;
}
