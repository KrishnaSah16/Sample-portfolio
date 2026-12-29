"use client";
import { CheckCircle2Icon, CheckCircle2, LinkedinIcon, GithubIcon } from "@/components/icons";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function TechStrategyRealm() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PORTFOLIO_DATA.techSkills.map((cat, idx) => (
          <div key={idx} className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <CheckCircle2Icon className="w-5 h-5 text-cyan-400" />
              {cat.category}
            </h3>
            <div className="space-y-6">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-300 font-medium">{skill.name}</span>
                    <span className="text-cyan-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-cyan-500 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-zinc-500 font-mono flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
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
          href="https://linkedin.com/in/kaivance-sample"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#0a66c2]/10 border border-[#0a66c2]/30 text-[#0a66c2] hover:bg-[#0a66c2]/20 transition-all group"
        >
          <LinkedinIcon className="w-5 h-5" />
          <span className="font-bold">Connect on LinkedIn ↗</span>
        </a>
        <a
          href="https://github.com/kaivance-dev"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-zinc-800 border border-zinc-700 text-white hover:bg-zinc-700 transition-all"
        >
          <GithubIcon className="w-5 h-5" />
          <span className="font-bold">Follow on GitHub ↗</span>
        </a>
      </div>
    </div>
  );
}
