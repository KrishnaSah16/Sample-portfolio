"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { LayoutGroup } from "motion/react";
import dynamic from "next/dynamic";
import { CLIENT_PROJECTS } from "@/data/portfolio";
import { GITHUB_PROJECTS } from "@/data/portfolio";
import { CREATOR_PIECES } from "@/data/portfolio";

// Dynamic client-only loaders (ssr: false)
const OrbitalIntro = dynamic(() => import("@/components/3d/OrbitalIntro"), { ssr: false });
const CylinderStage = dynamic(() => import("@/components/3d/CylinderStage"), { ssr: false });
const SpotlightOverlay = dynamic(() => import("@/components/3d/SpotlightOverlay"), { ssr: false });

export default function Home() {
  const [stage, setStage] = useState<'intro' | '3d-stage' | 'spotlight'>('intro');

  // Browser history state sync for back navigation
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const id = window.location.hash.replace('#item=', '');
      const currentStage = window.sessionStorage.getItem('navStage') || 'intro';

      if (currentStage === 'spotlight') {
        // In spotlight - go back to 3D stage
        if (!id || id === 'enter-stage') {
          setStage('3d-stage');
          window.sessionStorage.setItem('navStage', '3d-stage');
        }
        window.history.replaceState({}, '', '#');
      } else if (currentStage === '3d-stage') {
        // In 3D stage - go to intro
        setStage('intro');
        window.sessionStorage.setItem('navStage', 'intro');
        window.history.replaceState({}, '', '/');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track stage in sessionStorage for reliable back navigation
  useEffect(() => {
    window.sessionStorage.setItem('navStage', stage);
  }, [stage]);

  // Enter the 3D Gallery
  const handleEnterRealms = () => {
    setStage('3d-stage');
    window.history.pushState({ stage: '3d-stage' }, '', '#item=enter-stage');
  };

  // Handle tile click - navigate to spotlight
  const handleTileClick = (itemId: string) => {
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
    const id = window.location.hash.replace('#item=', '');
    // If we came from a tile, go back to 3D stage
    if (id && id !== 'enter-stage') {
      setStage('3d-stage');
    } else {
      setStage('3d-stage'); // Default to 3D stage
    }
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
            <OrbitalIntro onEnterStage={handleEnterRealms} />
          )}
          {stage === '3d-stage' && (
            <CylinderStage
              onBack={handleBackFrom3DStage}
              onTileClick={handleTileClick}
            />
          )}
          {stage === 'spotlight' && (
            <SpotlightOverlay
              activeItemId={window.location.hash.replace('#item=', '')}
              onClose={handleBackFromSpotlight}
              projects={CLIENT_PROJECTS}
              githubProjects={GITHUB_PROJECTS}
              creatorPieces={CREATOR_PIECES}
            />
          )}
        </AnimatePresence>

        <LayoutGroup>
          {stage !== 'intro' && stage !== '3d-stage' && stage !== 'spotlight' && (
            <div className="hidden" />
          )}
        </LayoutGroup>
      </main>
    </MotionConfig>
  );
}