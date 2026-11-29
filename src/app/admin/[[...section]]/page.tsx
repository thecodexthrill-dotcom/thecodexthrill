import type { Metadata } from "next";
import { AdminPage } from "@/components/pages/AdminPage";
import { requireWorkspace } from "@/lib/supabase/access";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Super Admin Command Center | TheCodexThrill",
  robots: { index: false, follow: false },
};

export default async function Page({
  params,
}: {
  params: Promise<{ section?: string[] }>;
}) {
  const { section = [] } = await params;
  await requireWorkspace("admin", section);
  return <AdminPage />;
}
