"use client";
import { Play, ExternalLinkIcon, YoutubeIcon, InstagramIcon } from "@/components/icons";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function CreatorStudioRealm() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.creatorPieces.map((piece) => (
          <div key={piece.id} className="rounded-3xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden flex flex-col justify-between shadow-xl">
            <div className={`p-6 bg-gradient-to-br ${piece.previewGradient} border-b border-zinc-800 relative`}>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-md bg-black/60 border border-zinc-700 text-[11px] font-mono text-rose-300 backdrop-blur-md">
                  {piece.platform}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-300 flex items-center gap-1">
                  <Play className="w-3 h-3 text-rose-400" />
                  <span>{piece.durationOrFormat}</span>
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">{piece.title}</h3>
              <p className="text-xs font-mono text-rose-300">{piece.metrics}</p>
            </div>

            <div className="p-6 space-y-6 flex-grow flex flex-col justify-between">
              <div>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                  {piece.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {piece.gearOrStack.map((gear, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                      {gear}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-500">Verified Creator Reach</span>
                <a
                  href={piece.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-medium text-xs flex items-center gap-2 shadow-lg shadow-rose-600/30 transition-all"
                >
                  <span>Watch Content ↗</span>
                  <ExternalLinkIcon className="w-4 h-4" />
                </a>
              </div>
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
          <span className="font-bold">YouTube Channel (145K Subs) ↗</span>
        </a>
        <a
          href="https://instagram.com/kaivance.sample.creatives"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600/10 to-pink-600/10 border border-pink-500/30 text-pink-400 hover:bg-pink-600/20 transition-all"
        >
          <InstagramIcon className="w-5 h-5" />
          <span className="font-bold">Instagram Visuals (82K Followers) ↗</span>
        </a>
      </div>
    </div>
  );
}