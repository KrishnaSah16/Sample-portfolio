"use client";

import dynamic from "next/dynamic";
import { CLIENT_PROJECTS } from "@/data/portfolio";
import { GITHUB_PROJECTS } from "@/data/portfolio";
import { CREATOR_PIECES } from "@/data/portfolio";

// Dynamic client-only loader for the 3D Unified Stage (ssr: false)
const UnifiedStage = dynamic(() => import("@/components/3d/UnifiedStage"), { ssr: false });

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B090B] text-white selection:bg-orange-500/30 selection:text-orange-200">
      <UnifiedStage />
    </main>
  );
}