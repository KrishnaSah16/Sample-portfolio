"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "motion/react";
import { LayoutGroup } from "motion/react";
import PortalHero from "@/components/PortalHero";
import RealmHubStage from "@/components/RealmHubStage";
import RealmViewport from "@/components/RealmViewport";
import { cn } from "@/lib/utils";

export default function Home() {
  const [showHub, setShowHub] = useState<boolean>(true);
  const [activeRealm, setActiveRealm] = useState<number | null>(null);

  // Enter the 3D Hub from Hero
  const handleEnterRealms = () => {
    setShowHub(false);
  };

  // Open a specific Realm overlay
  const handleSelectRealm = (realmId: number) => {
    setActiveRealm(realmId);
  };

  // Close the overlay and return to Hub
  const handleCloseOverlay = () => {
    setActiveRealm(null);
  };

  // Navigation between realms
  const realmOrder = [1, 2, 3, 4, 5, 6];

  const handlePrevRealm = () => {
    if (activeRealm === null) return;
    const currentIndex = realmOrder.indexOf(activeRealm);
    const prevIndex = (currentIndex - 1 + realmOrder.length) % realmOrder.length;
    setActiveRealm(realmOrder[prevIndex]);
  };

  const handleNextRealm = () => {
    if (activeRealm === null) return;
    const currentIndex = realmOrder.indexOf(activeRealm);
    const nextIndex = (currentIndex + 1) % realmOrder.length;
    setActiveRealm(realmOrder[nextIndex]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#07070A] text-white selection:bg-cyan-500/30 selection:text-cyan-200">
        <AnimatePresence mode="wait">
          {showHub ? (
            <motion.div
              key="portal-hero"
              initial={{ opacity: 1, scale: 1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(15px)" }}
              transition={{ duration: 0.7, type: "spring", stiffness: 300, damping: 40 }}
            >
              <PortalHero onEnterRealms={handleEnterRealms} onSelectRealm={handleSelectRealm} />
            </motion.div>
          ) : (
            <motion.div
              key="unified-hub"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 30 }}
              className="relative"
            >
              <RealmHubStage onSelectRealm={handleSelectRealm} />
            </motion.div>
          )}
        </AnimatePresence>

        <LayoutGroup>
          <AnimatePresence>
            {activeRealm !== null && (
              <RealmViewport
                activeRealmId={activeRealm}
                onClose={handleCloseOverlay}
                onPrev={handlePrevRealm}
                onNext={handleNextRealm}
              />
            )}
          </AnimatePresence>
        </LayoutGroup>
      </main>
    </MotionConfig>
  );
}
