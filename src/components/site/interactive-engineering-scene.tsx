"use client";

import dynamic from "next/dynamic";
import { Engineering3DFallback } from "@/components/site/engineering-3d-scene";

const Engineering3DSceneDynamic = dynamic(
  () => import("@/components/site/engineering-3d-scene"),
  {
    ssr: false,
    loading: () => <Engineering3DFallback />,
  }
);

export function InteractiveEngineeringScene({ className = "" }: { className?: string }) {
  return <Engineering3DSceneDynamic className={className} />;
}

