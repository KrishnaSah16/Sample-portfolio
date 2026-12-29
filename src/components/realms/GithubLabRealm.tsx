"use client";
import { GithubIcon, ShieldCheckIcon, ExternalLinkIcon, LinkedinIcon } from "@/components/icons";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function GithubLabRealm() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PORTFOLIO_DATA.githubProjects.map((repo) => (
          <div key={repo.id} className="p-6 rounded-3xl bg-zinc-900/60 border border-zinc-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 font-mono font-bold text-base text-emerald-400">
                  <GithubIcon className="w-5 h-5 text-zinc-300" />
                  <span>{repo.name}</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1 text-amber-400">
                    <GithubIcon className="w-3.5 h-3.5" />{" "}
                    <span>{repo.stars}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <GithubIcon className="w-3.5 h-3.5" />{" "}
                    <span>{repo.forks}</span>
                  </span>
                </div>
              </div>

              <p className="text-sm text-zinc-300 mb-6 leading-relaxed">
                {repo.problem}
              </p>

              <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 text-xs font-mono text-emerald-400 mb-6 flex items-center gap-2.5">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{repo.architectureHighlight}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-zinc-800/80">
              <div className="flex flex-wrap gap-1.5">
                {repo.stack.map((tech, i) => (
                  <span key={i} className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 font-mono text-xs flex items-center gap-1.5 transition-all border border-emerald-500/30"
              >
                <span>GitHub Repo ↗</span>
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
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
          className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#0a66c2]/10 border border-[#0a66c2]/30 text-[#0a66c2] hover:bg-[#0a66c2]/20 transition-all"
        >
          <LinkedinIcon className="w-5 h-5" />
          <span className="font-bold">Verify Credentials on LinkedIn ↗</span>
        </a>
      </div>
    </div>
  );
}