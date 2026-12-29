"use client";
import { Compass, ArrowUpRight } from "@/components/icons";

import React from "react";
import { motion } from "motion/react";
import { REALMS, RealmData } from "@/data/portfolio";

interface RealmHubStageProps {
  onSelectRealm: (realmId: number) => void;
}

export default function RealmHubStage({ onSelectRealm }: RealmHubStageProps) {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-mono text-cyan-400 mb-3 shadow-md">
          <Compass className="w-3.5 h-3.5" />
          <span>ACT 2 // 3D CURVED PANORAMIC REALM STAGE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Choose Your Realm
        </h2>
        <p className="text-sm md:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Every domain of my professional engineering and creator practice is structured into a dedicated, proof-backed realm. Click any portal to dive in.
        </p>
      </div>

      {/* 3D Curved Panoramic Grid Stage */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 [perspective:1400px]">
        {REALMS.map((realm, index) => (
          <motion.div
            key={realm.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ y: -8, scale: 1.02, rotateX: 2, rotateY: 2 }}
            onClick={() => onSelectRealm(realm.id)}
            className="group relative rounded-3xl bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 border border-zinc-800/90 hover:border-zinc-600 p-7 shadow-2xl cursor-pointer flex flex-col justify-between overflow-hidden backdrop-blur-xl"
            style={{
              boxShadow: `0 10px 40px -10px rgba(0,0,0,0.8), 0 0 25px -5px ${realm.accentHex}15`,
            }}
          >
            {/* Ambient Accent Glow on Hover */}
            <div
              className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none"
              style={{ backgroundColor: realm.accentHex }}
            />

            <div>
              {/* Realm Number & KPI Badge */}
              <div className="flex items-center justify-between mb-6">
                <span
                  className="px-3 py-1 rounded-xl text-xs font-mono font-bold tracking-wider border shadow-md"
                  style={{
                    backgroundColor: realm.accentHex + "15",
                    borderColor: realm.accentHex + "40",
                    color: realm.accentHex,
                  }}
                >
                  REALM 0{realm.id}
                </span>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800">
                  {realm.kpiTag}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                {realm.title}
              </h3>
              <p className="text-xs font-mono text-zinc-400 mb-4">
                {realm.subtitle}
              </p>
              <p className="text-xs md:text-sm text-zinc-300 leading-relaxed mb-6">
                {realm.description}
              </p>
            </div>

            {/* Enter Realm CTA Link */}
            <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400">Deep Dive Experience</span>
              <span
                className="flex items-center gap-1 font-bold transition-transform group-hover:translate-x-1"
                style={{ color: realm.accentHex }}
              >
                <span>Explore Realm</span>
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
