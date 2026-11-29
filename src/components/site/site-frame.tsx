"use client";

import { usePathname } from "next/navigation";
import { type ReactNode } from "react";
import { TheCodexThrillApp } from "@/components/layout/TheCodexThrillApp";
import { pathToState } from "@/context/CompanyContext";

export function SiteFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { tab } = pathToState(pathname || "/");

  return (
    <TheCodexThrillApp forcedTab={tab}>
      {children}
    </TheCodexThrillApp>
  );
}

export default SiteFrame;
