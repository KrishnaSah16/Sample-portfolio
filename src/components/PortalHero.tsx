"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { SparklesIcon, AwardIcon, ArrowRightIcon } from "@/components/icons";
import { REALMS } from "@/data/portfolio";

interface PortalHeroProps {
  onEnterRealms: () => void;
  onSelectRealm: (realmId: number) => void;
}

export default function PortalHero({ onEnterRealms, onSelectRealm }: PortalHeroProps) {
  const [radius, setRadius] = useState(235);

  useEffect(() => {
    const updateRadius = () => {
      setRadius(window.innerWidth < 768 ? 140 : 235);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 py-20 bg-[#07070A] text-white">
      {/* Ambient Atmospheric Radial Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-cyan-950/25 via-indigo-950/20 to-amber-950/20 rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      {/* Top HUD Telemetry */}
      <div className="absolute top-6 left-6 hidden md:flex items-center gap-2 text-xs font-mono text-zinc-400 bg-zinc-900/80 border border-zinc-800 px-3.5 py-1.5 rounded-full backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span>UNIFIED_HUB // ALL_REALMS_ACTIVE // KAI VANCE</span>
      </div>

      <div className="absolute top-6 right-6 hidden md:flex items-center gap-3 text-xs font-mono text-zinc-400 bg-zinc-900/80 border border-zinc-800 px-3.5 py-1.5 rounded-full backdrop-blur-md">
        <span>SF, CA & TOKYO, JP</span>
        <span className="text-zinc-600">|</span>
        <span className="text-amber-400">18M+ TOTAL VIEWS</span>
      </div>

      {/* Central Orbital Ring Intro with 6 Realm Mini Portals */}
      <div className="relative w-full max-w-4xl h-[360px] md:h-[460px] flex items-center justify-center my-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
          className="absolute w-[320px] h-[320px] md:w-[500px] md:h-[500px] rounded-full border border-zinc-800/80 flex items-center justify-center pointer-events-none"
        >
          {REALMS.map((realm, i) => {
            const angleDeg = i * (360 / REALMS.length);
            const angleRad = (angleDeg * Math.PI) / 180;
            const x = Number((Math.cos(angleRad) * radius).toFixed(2));
            const y = Number((Math.sin(angleRad) * radius).toFixed(2));

            return (
              <button
                key={realm.id}
                onClick={() => onSelectRealm(realm.id)}
                className="absolute px-3 py-1.5 rounded-lg text-xs font-mono shadow-xl border backdrop-blur-md flex items-center gap-2 transition-transform hover:scale-110 pointer-events-auto cursor-pointer"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                  backgroundColor: "rgba(10, 10, 15, 0.95)",
                  borderColor: `${realm.accentHex}40`,
                  color: realm.accentHex,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: realm.accentHex }}
                />
                <span className="truncate max-w-[120px]">
                  Realm 0{realm.id}: {realm.title.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Center Editorial Typography */}
        <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-700/60 text-zinc-300 text-xs font-mono mb-4 shadow-lg">
              <SparklesIcon className="w-3.5 h-3.5 text-cyan-400" />
              <span>Kai Vance — Creative Technologist & Visual Creator</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-4">
              All Realms. <br />
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-amber-400 bg-clip-text text-transparent">
                One Unified Stage.
              </span>
            </h1>

            <p className="text-sm md:text-base text-zinc-400 mb-8 max-w-xl mx-auto leading-relaxed">
              Explore professional engineering architectures, GitHub telemetry, client case studies, creator video essays, and social nexuses in a single seamless experience.
            </p>

            {/* Cinematic Primary Portal Trigger */}
            <motion.button
              type="button"
              onClick={onEnterRealms}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-amber-600 text-white font-semibold shadow-2xl shadow-cyan-950/50 hover:brightness-110 transition-all cursor-pointer"
            >
              <AwardIcon className="w-5 h-5 text-cyan-200" />
              <span>Enter the Realms</span>
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-6 flex flex-col items-center gap-2 text-zinc-500 text-xs font-mono">
        <span>SCROLL OR CLICK TO WARP</span>
        <div className="w-4 h-8 rounded-full border border-zinc-700 flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1.5 h-2 rounded-full bg-cyan-400"
          />
        </div>
      </div>
    </div>
  );
}