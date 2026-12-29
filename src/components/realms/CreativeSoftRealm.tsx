"use client";
import { VideoIcon, CheckCircle2Icon, YoutubeIcon, InstagramIcon } from "@/components/icons";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function CreativeSoftRealm() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PORTFOLIO_DATA.creativeSkills.map((cat, idx) => (
          <div key={idx} className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <VideoIcon className="w-5 h-5 text-amber-400" />
              {cat.category}
            </h3>
            <div className="space-y-6">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-300 font-medium">{skill.name}</span>
                    <span className="text-amber-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-zinc-500 font-mono flex items-center gap-1.5">
                    <CheckCircle2Icon className="w-3 h-3 text-emerald-500" />
                    Proof: {skill.proof}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Realm Socials */}
      <div className="flex flex-wrap gap-4 pt-12 border-t border-zinc-900">
        <a
          href="https://youtube.com/@kaivance-sample"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-red-600/10 border border-red-500/30 text-red-400 hover:bg-red-600/20 transition-all"
        >
          <YoutubeIcon className="w-5 h-5" />
          <span className="font-bold">Watch YouTube Channel ↗</span>
        </a>
        <a
          href="https://instagram.com/kaivance.sample.creatives"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600/10 to-pink-600/10 border border-pink-500/30 text-pink-400 hover:bg-pink-600/20 transition-all"
        >
          <InstagramIcon className="w-5 h-5" />
          <span className="font-bold">View Instagram Visuals ↗</span>
        </a>
      </div>
    </div>
  );
}