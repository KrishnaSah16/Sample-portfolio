"use client";
import { ArrowLeft, ArrowRight, X } from "@/components/icons";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { REALMS, RealmData } from "@/data/portfolio";

// Realm-specific Content Components (Stubs to be filled)
import TechStrategyRealm from "./realms/TechStrategyRealm";
import CreativeSoftRealm from "./realms/CreativeSoftRealm";
import GithubLabRealm from "./realms/GithubLabRealm";
import ClientWorksRealm from "./realms/ClientWorksRealm";
import CreatorStudioRealm from "./realms/CreatorStudioRealm";
import ConnectRealm from "./realms/ConnectRealm";

interface RealmViewportProps {
  activeRealmId: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function RealmViewport({
  activeRealmId,
  onClose,
  onNext,
  onPrev,
}: RealmViewportProps) {
  const activeRealm = REALMS.find((r) => r.id === activeRealmId);

  // Background Scroll Locking
  useEffect(() => {
    if (activeRealmId !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeRealmId]);

  // Keyboard Support (Esc)
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const renderRealmContent = () => {
    if (!activeRealmId) return null;
    switch (activeRealmId) {
      case 1: return <TechStrategyRealm />;
      case 2: return <CreativeSoftRealm />;
      case 3: return <GithubLabRealm />;
      case 4: return <ClientWorksRealm />;
      case 5: return <CreatorStudioRealm />;
      case 6: return <ConnectRealm />;
      default: return null;
    }
  };

  return (
    <AnimatePresence>
      {activeRealm && (
        <motion.div
          key="realm-overlay"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-0 z-[100] w-full h-screen bg-[#07070A] overflow-y-auto"
        >
          {/* Subtle Atmospheric Accent Background */}
          <div className="fixed inset-0 pointer-events-none">
            <div
              className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full blur-[150px] opacity-10"
              style={{ backgroundColor: activeRealm.accentHex }}
            />
            <div
              className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full blur-[150px] opacity-10"
              style={{ backgroundColor: activeRealm.accentHex }}
            />
          </div>

          {/* Sticky Spatial Navigation Bar */}
          <header className="sticky top-0 z-[110] w-full px-6 py-4 backdrop-blur-xl bg-[#07070A]/80 border-b border-zinc-800/80">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-600 transition-all cursor-pointer group"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                  <span>← All Realms</span>
                </button>

                <div className="hidden md:flex items-center gap-3 border-l border-zinc-800 pl-6">
                  <span
                    className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold"
                    style={{ backgroundColor: activeRealm.accentHex + "15", color: activeRealm.accentHex, border: `1px solid ${activeRealm.accentHex}40` }}
                  >
                    REALM 0{activeRealm.id}
                  </span>
                  <span className="text-sm font-bold text-white tracking-tight">{activeRealm.title}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center bg-zinc-900 p-1 rounded-xl border border-zinc-800">
                  <button
                    onClick={onPrev}
                    className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="w-px h-4 bg-zinc-800 mx-1" />
                  <button
                    onClick={onNext}
                    className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </header>

          {/* Main Realm Content Area */}
          <main className="relative z-10 w-full min-h-full pb-24">
            <div className="max-w-7xl mx-auto px-6 pt-12 md:pt-20">
              <div className="mb-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <span className="text-xs font-mono uppercase tracking-[0.2em] mb-3 block" style={{ color: activeRealm.accentHex }}>
                    System Reality Discovery
                  </span>
                  <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
                    {activeRealm.title}
                  </h1>
                  <p className="text-lg md:text-xl text-zinc-400 max-w-3xl leading-relaxed">
                    {activeRealm.subtitle}. {activeRealm.description}
                  </p>
                </motion.div>
              </div>

              {/* Dynamic Content Per Realm */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {renderRealmContent()}
              </motion.div>
            </div>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
