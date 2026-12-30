"use client";

import { motion } from "motion/react";

interface OrbitalIntroProps {
  onEnterStage: () => void;
}

export default function OrbitalIntro({
  onEnterStage,
}: OrbitalIntroProps) {
  const handleEnterClick = () => {
    onEnterStage();
  };

  return (
    <div className="relative min-h-screen bg-[#07070A] text-white overflow-hidden flex flex-col items-center justify-center px-4 py-20">
      <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700/60 text-zinc-300 text-xs font-mono mb-8 shadow-lg">
          <svg className="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path className="stroke-2 stroke-white" d="M12 2L2 7l10 5 10-5-10-5z" />
          </svg>
          <span>Kai Vance — Creative Technologist &amp; Visual Creator</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
          I&apos;m Kai Vance — Creative Technologist &amp; Visual Creator
        </h1>

        <p className="text-lg md:text-base text-zinc-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Explore professional engineering architectures, GitHub telemetry, client case studies,
          creator video essays, and social nexuses in a single seamless experience.
        </p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 40 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={handleEnterClick}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-amber-600 text-white font-semibold shadow-2xl shadow-cyan-950/50 hover:brightness-110 transition-all cursor-pointer"
        >
          <svg className="w-5 h-5 text-cyan-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path className="stroke-2 stroke-white" d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          <span>Enter Stage</span>
        </motion.button>
      </div>
    </div>
  );
}