"use client";

import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import ConcentricCylinderIntro from "./ConcentricCylinderIntro";
import AtmosphericWaveBackdrop from "./AtmosphericWaveBackdrop";

interface UnifiedStageProps {
  onTileClick?: (itemId: string) => void;
}

export default function UnifiedStage({
  onTileClick,
}: UnifiedStageProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Wheel/scroll handler at DOM level, passing down state to Canvas children
  return (
    <div
      className="fixed inset-0 w-full h-screen bg-[#0B090B]"
      onWheel={(e) => {
        const delta = e.deltaY * 0.0005;
        setScrollProgress((prev) => Math.max(0, Math.min(1, prev + delta)));
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 10.5], fov: 44 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          {/* Backdrop shader */}
          <AtmosphericWaveBackdrop />

          {/* Intro component using hooks safely inside Canvas */}
          <ConcentricCylinderIntro scrollProgress={scrollProgress} />

          {/* Ambient lighting */}
          <ambientLight intensity={0.5} />
        </Suspense>
      </Canvas>

      {/* Editorial HUD Overlay */}
      <div className="absolute inset-0 pointer-events-none z-20 flex flex-col justify-center items-center">
        {/* Hollow Ring Center Copy */}
        <div className="max-w-[240px] text-center">
          <p className="text-xl md:text-2xl leading-snug text-white/95 font-sans">
            I&apos;m <span className="italic font-serif">Kai Vance.</span><br />
            A <span className="italic font-serif">creative</span> technologist.
          </p>
        </div>

        {/* Top Header */}
        <div className="fixed top-0 inset-x-0 px-6 py-5 flex justify-between items-center">
          <div className="text-white off-white text-sm tracking-tight font-sans">
            KaiVance
          </div>
          <div className="flex gap-3 pointer-events-auto">
            <div className="flex items-center gap-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-4 py-1.5">
              {/* Social icons placeholder */}
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
            </div>
            <button className="bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur-md text-white text-[10px] uppercase tracking-wider px-5 py-1.5 rounded-full transition-colors">
              Let&apos;s talk
            </button>
          </div>
        </div>

        {/* Left & Right Edge Copy */}
        <div className="hidden md:flex fixed inset-x-0 top-1/2 -translate-y-1/2 justify-between px-10">
          <div className="text-[11px] leading-relaxed text-zinc-400/75 max-w-[175px]">
            Full-stack architecture, GitHub proofs &amp; high-conversion client websites.
          </div>
          <div className="text-[11px] leading-relaxed text-zinc-400/75 max-w-[175px] text-right">
            Visual storytelling, motion craft &amp; creator ecosystems across YouTube &amp; IG.
          </div>
        </div>

        {/* Bottom Hint */}
        <div className="fixed bottom-10 inset-x-0 text-center">
          <div className="text-[11px] font-mono tracking-[0.2em] text-zinc-400/70 uppercase">
            SCROLL TO ENTER
          </div>
        </div>
      </div>
    </div>
  );
}