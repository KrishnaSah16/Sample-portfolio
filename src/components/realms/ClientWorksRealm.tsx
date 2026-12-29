"use client";
import { ArrowUpRightIcon, GithubIcon, ExternalLinkIcon, LinkedinIcon } from "@/components/icons";

import React from "react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export default function ClientWorksRealm() {
  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.clientProjects.map((client) => (
          <div key={client.id} className="rounded-3xl bg-zinc-900/60 border border-zinc-800/80 overflow-hidden flex flex-col justify-between shadow-xl">
            <div className={`p-6 bg-gradient-to-br ${client.previewGradient} border-b border-zinc-800 relative`}>
              <div className="flex items-center justify-between mb-4">
                <span className="px-2.5 py-1 rounded-md bg-black/60 border border-zinc-700 text-[11px] font-mono text-indigo-300 backdrop-blur-md">
                  {client.category}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-zinc-950/80 border border-zinc-800 text-[11px] font-mono text-zinc-300">
                  {client.year}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{client.title}</h3>
              <p className="text-xs font-mono text-zinc-300">{client.client}</p>
            </div>

            <div className="p-6 space-y-6 flex-grow flex flex-col justify-between">
              <div>
                <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                  {client.description}
                </p>

                <div className="p-3.5 rounded-2xl bg-zinc-950 border border-zinc-800 mb-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-950 border border-indigo-800 flex items-center justify-center text-indigo-400 shrink-0">
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-zinc-400">Verified KPI Metric</div>
                    <div className="text-xs font-bold text-white">{client.metric}</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {client.techStack.map((tech, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800/80 flex items-center justify-between gap-3">
                {client.githubUrl && (
                  <a
                    href={client.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={client.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all"
                >
                  <span>Visit Client Website ↗</span>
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
          href="https://linkedin.com/in/kaivance-sample"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#0a66c2]/10 border border-[#0a66c2]/30 text-[#0a66c2] hover:bg-[#0a66c2]/20 transition-all"
        >
          <LinkedinIcon className="w-5 h-5" />
          <span className="font-bold">Client References on LinkedIn ↗</span>
        </a>
      </div>
    </div>
  );
}