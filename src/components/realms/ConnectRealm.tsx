"use client";
import { ArrowUpRightIcon } from "@/components/icons";

import React from "react";

export default function ConnectRealm() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Professional & Client Lane */}
      <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 space-y-8 backdrop-blur-sm">
        <div>
          <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-800 text-xs font-mono text-cyan-400 mb-4 inline-block">
            PROFESSIONAL & CLIENT LANE
          </span>
          <h3 className="text-2xl font-bold text-white mb-2">Architectural Engineering</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Direct channel for enterprise client inquiries, technical directorship, and full-stack spatial web builds.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href="https://linkedin.com/in/kaivance-sample"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-cyan-500/50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-950 text-blue-400 flex items-center justify-center">
                <ArrowUpRightIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-zinc-400">LinkedIn Profile</div>
                <div className="text-base font-bold text-white group-hover:text-cyan-400">Kai Vance ↗</div>
              </div>
            </div>
            <ArrowUpRightIcon className="w-5 h-5 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>

          <a
            href="https://github.com/kaivance-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-cyan-500/50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-zinc-800 text-white flex items-center justify-center">
                <ArrowUpRightIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-zinc-400">GitHub Organization</div>
                <div className="text-base font-bold text-white group-hover:text-cyan-400">@kaivance-dev ↗</div>
              </div>
            </div>
            <ArrowUpRightIcon className="w-5 h-5 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>

          <a
            href="mailto:kai.vance.pro@sample.dev"
            className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-cyan-500/50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-950 text-cyan-400 flex items-center justify-center">
                <ArrowUpRightIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-zinc-400">Direct Client Email</div>
                <div className="text-base font-bold text-white group-hover:text-cyan-400">kai.vance.pro@sample.dev ↗</div>
              </div>
            </div>
            <ArrowUpRightIcon className="w-5 h-5 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Creator & Brand Lane */}
      <div className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 space-y-8 backdrop-blur-sm">
        <div>
          <span className="px-3 py-1 rounded-full bg-amber-950 border border-amber-800 text-xs font-mono text-amber-400 mb-4 inline-block">
            CREATOR & BRAND LANE
          </span>
          <h3 className="text-2xl font-bold text-white mb-2">Media & Partnerships</h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Direct channel for brand sponsorships, video keynote invitations, and audience collaborations.
          </p>
        </div>

        <div className="space-y-4">
          <a
            href="https://youtube.com/@kaivance-sample"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-950 text-red-500 flex items-center justify-center">
                <ArrowUpRightIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-zinc-400">YouTube Channel</div>
                <div className="text-base font-bold text-white group-hover:text-amber-400">145K Subscribers ↗</div>
              </div>
            </div>
            <ArrowUpRightIcon className="w-5 h-5 text-zinc-500 group-hover:text-amber-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>

          <a
            href="https://instagram.com/kaivance.sample.creatives"
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-orange-950 text-amber-400 flex items-center justify-center">
                <ArrowUpRightIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-zinc-400">Instagram Visuals</div>
                <div className="text-base font-bold text-white group-hover:text-amber-400">82K Followers ↗</div>
              </div>
            </div>
            <ArrowUpRightIcon className="w-5 h-5 text-zinc-500 group-hover:text-amber-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>

          <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-950 text-amber-400 flex items-center justify-center">
                <ArrowUpRightIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-zinc-400">Creator Media Kit</div>
                <div className="text-base font-bold text-white">Kai_Vance_MediaKit_2026.pdf</div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-lg bg-zinc-800 text-xs font-mono text-zinc-400 border border-zinc-700">Available</span>
          </div>
        </div>
      </div>
    </div>
  );
}