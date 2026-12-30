"use client";

import { useEffect, useCallback } from "react";
import { ClientProject } from "@/data/portfolio";

interface SpotlightOverlayProps {
  activeItemId: string;
  onClose: () => void;
  projects: ClientProject[];
  githubProjects: { id: string; name?: string; problem?: string; githubUrl?: string; url?: string }[];
  creatorPieces: { id: string; title?: string; description?: string; watchUrl?: string }[];
}

// Helper function to get project data
function getProjectData<Id extends string>(
  activeItemId: Id,
  projects: ClientProject[],
  githubProjects: { id: string; name?: string; problem?: string; githubUrl?: string; url?: string }[],
  creatorPieces: { id: string; title?: string; description?: string; watchUrl?: string }[]
) {
  const activeProject = projects.find((p) => p.id === activeItemId);
  const githubProject = githubProjects.find((p) => p.id === activeItemId);
  const creatorPiece = creatorPieces.find((p) => p.id === activeItemId);

  const projectType: "client" | "github" | "creator" = activeProject
    ? "client"
    : githubProject
    ? "github"
    : "creator";

  return { projectType, activeProject, githubProject, creatorPiece };
}

export default function SpotlightOverlay({
  activeItemId,
  onClose,
  projects,
  githubProjects,
  creatorPieces,
}: SpotlightOverlayProps) {
  // Resolve the project data based on activeItemId - using local arrays for simplicity
  const { projectType, activeProject, githubProject, creatorPiece } = getProjectData(activeItemId, projects, githubProjects, creatorPieces);

  // Determine resolved project
  const resolvedProject: ClientProject | (typeof githubProject) | (typeof creatorPiece) | undefined = activeProject || githubProject || creatorPiece;

  // Keyboard escape listener - always defined at top level, always used
  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [handleEscape]);

  // Early return without hook - this is fine since hooks are called before the return
  if (!resolvedProject) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-zinc-900/90 border border-zinc-800/50 rounded-2xl max-w-2xl w-full overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white text-2xl"
          aria-label="Close"
        >
          &times;
        </button>

        <div className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4">
            {projectType === "client" && (resolvedProject as ClientProject).title}
            {projectType === "github" && (resolvedProject as { name?: string }).name}
            {projectType === "creator" && (resolvedProject as { title?: string }).title}
          </h2>

          <div className="bg-zinc-800/50 rounded-xl p-4 mb-6">
            <p className="text-zinc-300 leading-relaxed">
              {projectType === "client" && (resolvedProject as ClientProject).description}
              {projectType === "github" && (resolvedProject as { problem?: string }).problem}
              {projectType === "creator" && (resolvedProject as { description?: string }).description}
            </p>
          </div>

          {/* KPI Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            {projectType === "client" && (
              <>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-amber-400">+184%</div>
                  <div className="text-xs text-zinc-400">Conv.</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-cyan-400">99</div>
                  <div className="text-xs text-zinc-400">Lighthouse</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-cyan-400">1.2M+</div>
                  <div className="text-xs text-zinc-400">Views</div>
                </div>
              </>
            )}
            {projectType === "github" && (
              <>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-zinc-300">4.8k</div>
                  <div className="text-xs text-zinc-400">Stars</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-zinc-300">410</div>
                  <div className="text-xs text-zinc-400">Forks</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-cyan-400">100</div>
                  <div className="text-xs text-zinc-400">Lighthouse</div>
                </div>
              </>
            )}
            {projectType === "creator" && (
              <>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-cyan-400">18M+</div>
                  <div className="text-xs text-zinc-400">Views</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-cyan-400">145K</div>
                  <div className="text-xs text-zinc-400">Subs</div>
                </div>
                <div className="bg-zinc-800/50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-zinc-300">24:18</div>
                  <div className="text-xs text-zinc-400">Duration</div>
                </div>
              </>
            )}
          </div>

          {/* External Links */}
          <div className="flex flex-col sm:flex-row gap-3">
            {(projectType === "client" || projectType === "github") &&
             (projectType === "client" ? (resolvedProject as ClientProject).liveUrl : (resolvedProject as { url?: string }).url) && (
              <a
                href={projectType === "client" ? (resolvedProject as ClientProject).liveUrl : (resolvedProject as { url?: string }).url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs text-center transition-all"
              >
                Visit Website ↗
              </a>
            )}
          </div>

          {/* Back to 3D Stage button */}
          <div className="mt-6">
            <button
              onClick={onClose}
              className="w-full px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white font-medium text-xs transition-colors"
            >
              ← Back to 3D Stage
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}