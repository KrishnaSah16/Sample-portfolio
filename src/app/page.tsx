"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { LayoutGroup } from "motion/react";
import { CLIENT_PROJECTS } from "@/data/portfolio";
import { GITHUB_PROJECTS } from "@/data/portfolio";
import { CREATOR_PIECES } from "@/data/portfolio";
import dynamic from "next/dynamic";

// Dynamic client-only loaders (ssr: false)
const UnifiedStage = dynamic(() => import("@/components/3d/UnifiedStage"), { ssr: false });
const SpotlightOverlay = dynamic(() => import("@/components/3d/SpotlightOverlay"), { ssr: false });

export default function Home() {
  const [stage, setStage] = useState<'intro' | '3d-stage' | 'spotlight'>('intro');
  const [activeItemId, setActiveItemId] = useState<string>('');

  // Browser history sync for back navigation
  useEffect(() => {
    const handlePopState = () => {
      const id = window.location.hash.replace('#item=', '');

      if (stage === 'spotlight') {
        // In spotlight - go back to 3D stage
        setStage('3d-stage');
        setActiveItemId(id);
        window.history.replaceState({}, '', id ? `#item=${id}` : '/');
      } else if (stage === '3d-stage') {
        // In 3D stage - go to intro (Act 1)
        setStage('intro');
        setActiveItemId('');
        window.history.replaceState({}, '', '/');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [stage]);

  // Enter the 3D Gallery
  const handleEnterStage = () => {
    setStage('3d-stage');
    window.history.pushState({ stage: '3d-stage' }, '', '#item=enter-stage');
  };

  // Navigate to spotlight on tile click
  const handleTileClick = (itemId: string) => {
    setActiveItemId(itemId);
    setStage('spotlight');
    window.history.pushState({ itemId }, '', `#item=${itemId}`);
  };

  // 3-way back navigation from 3d-stage
  const handleBackFrom3DStage = () => {
    setStage('intro');
    window.history.pushState({}, '', '/');
  };

  // 3-way back navigation from spotlight
  const handleBackFromSpotlight = () => {
    setStage('3d-stage');
    window.history.pushState({}, '', '#');
  };

  // Close spotlight via Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stage === 'spotlight') {
        handleBackFromSpotlight();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [stage]);

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#07070A] text-white selection:bg-cyan-500/30 selection:text-cyan-200">
        <AnimatePresence mode="wait">
          {stage === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative min-h-screen flex flex-col items-center justify-center"
            >
              <div className="text-center max-w-2xl mx-auto px-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700/60 text-zinc-300 text-xs font-mono mb-8 shadow-lg">
                  <span className="w-3.5 h-3.5 bg-cyan-400 rounded-full flex items-center justify-center">
                    <span className="text-black text-xs">♦</span>
                  </span>
                  <span>Kai Vance — Creative Technologist & Visual Creator</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6">
                  I&apos;m Kai Vance — Creative Technologist & Visual Creator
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
                  onClick={handleEnterStage}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-amber-600 text-white font-semibold shadow-2xl shadow-cyan-950/50 hover:brightness-110 transition-all cursor-pointer"
                >
                  <span className="w-5 h-5 text-cyan-200">▶</span>
                  <span>Enter Stage</span>
                </motion.button>
              </div>
            </motion.div>
          )}

          {stage === '3d-stage' && (
            <UnifiedStage
              key="stage"
              onBack={handleBackFrom3DStage}
              onTileClick={handleTileClick}
            />
          )}

          {stage === 'spotlight' && (
            <SpotlightOverlay
              key="spotlight"
              activeItemId={activeItemId}
              onClose={handleBackFromSpotlight}
              projects={CLIENT_PROJECTS}
              githubProjects={GITHUB_PROJECTS}
              creatorPieces={CREATOR_PIECES}
            />
          )}
        </AnimatePresence>

        <LayoutGroup>
          {stage === 'intro' && (
            <div className="hidden" />
          )}
        </LayoutGroup>
      </main>
    </MotionConfig>
  );
}