"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ClientProject, GitHubProject, CreatorPiece } from "@/data/portfolio";
import { UnifiedTileItem } from "./UnifiedStage";

interface SpotlightOverlayProps {
  activeItemId: string;
  onClose: () => void;
  projects: ClientProject[];
  githubProjects: GitHubProject[];
  creatorPieces: CreatorPiece[];
  tileItems: UnifiedTileItem[];
}

function getProjectData(activeItemId: string, projects: ClientProject[], githubProjects: GitHubProject[], creatorPieces: CreatorPiece[]) {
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
  tileItems,
}: SpotlightOverlayProps) {
  const { projectType, activeProject, githubProject, creatorPiece } = getProjectData(activeItemId, projects, githubProjects, creatorPieces);
  const resolvedProject = activeProject || githubProject || creatorPiece;

  // Find the tile item to get the exact thumbnailUrl
  const tileItem = tileItems.find((t) => t.id === activeItemId);
  const thumbnailUrl = tileItem?.thumbnailUrl;

  // Keyboard escape listener
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    },
    [onClose]
  );

  // Browser popstate (Back button) listener
  useEffect(() => {
    window.addEventListener("keydown", handleEscape);
    window.history.pushState({ spotlight: activeItemId }, "");
    const handlePopState = () => onClose();
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [activeItemId, handleEscape, onClose]);

  if (!resolvedProject || !thumbnailUrl) {
    return null;
  }

  // Extract KPI metrics based on project type
  const getKPIs = () => {
    if (projectType === "client" && activeProject) {
      // Parse metric string like "+210% Client Inquiry Conversion" or "$1.4M ARR • 18% Sub. Retention"
      const metric = activeProject.metric;
      const parts = metric.split("•").map((p) => p.trim());
      if (parts.length >= 3) {
        return parts.slice(0, 3).map((p) => ({ value: p.split(" ")[0], label: p.slice(p.split(" ")[0].length).trim() }));
      }
      return [
        { value: parts[0]?.split(" ")[0] || metric, label: parts[0]?.slice(parts[0].split(" ")[0].length).trim() || "Metric" },
        { value: "99/100", label: "Lighthouse" },
        { value: "1.2M+", label: "Views" },
      ];
    } else if (projectType === "github" && githubProject) {
      return [
        { value: githubProject.stars, label: "Stars" },
        { value: githubProject.forks, label: "Forks" },
        { value: githubProject.lighthouse, label: "Lighthouse" },
      ];
    } else if (projectType === "creator" && creatorPiece) {
      const metricParts = creatorPiece.metrics.split("•").map((p) => p.trim());
      return [
        { value: metricParts[0]?.split(" ")[0] || "18M+", label: metricParts[0]?.slice(metricParts[0].split(" ")[0].length).trim() || "Views" },
        { value: metricParts[1]?.split(" ")[0] || "145K", label: metricParts[1]?.slice(metricParts[1].split(" ")[0].length).trim() || "Subs" },
        { value: creatorPiece.durationOrFormat, label: "Duration" },
      ];
    }
    return [
      { value: "200+", label: "Projects" },
      { value: "99/100", label: "Lighthouse" },
      { value: "1.2M+", label: "Views" },
    ];
  };

  const kpis = getKPIs();

  // External redirect URLs
  const getExternalLinks = () => {
    if (projectType === "client" && activeProject) {
      return [
        { url: activeProject.liveUrl, label: "Visit Live Website", icon: "↗" },
        { url: activeProject.githubUrl, label: "Inspect GitHub Repo", icon: "↗" },
      ];
    } else if (projectType === "github" && githubProject) {
      return [
        { url: githubProject.url, label: "View on GitHub", icon: "↗" },
      ];
    } else if (projectType === "creator" && creatorPiece) {
      return [
        { url: creatorPiece.watchUrl, label: creatorPiece.platform === "YouTube" ? "Watch on YouTube" : "View on Instagram", icon: "↗" },
      ];
    }
    return [];
  };

  const externalLinks = getExternalLinks();

  // Title & Category
  const title = projectType === "client" ? activeProject?.title : projectType === "github" ? githubProject?.name : creatorPiece?.title;
  const category = projectType === "client" ? activeProject?.category : projectType === "github" ? "Open Source" : creatorPiece?.platform;
  const description = projectType === "client" ? activeProject?.description : projectType === "github" ? githubProject?.problem : creatorPiece?.description;
  const techStack = projectType === "client" ? activeProject?.techStack : projectType === "github" ? githubProject?.stack : creatorPiece?.gearOrStack;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        className="fixed inset-0 bg-[#08090D]/95 backdrop-blur-xl z-50 flex items-center justify-center p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="relative bg-zinc-950/95 border border-zinc-800/50 rounded-2xl max-w-7xl w-full max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between p-4 border-b border-zinc-800/50">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-mono text-orange-400/80 tracking-widest uppercase">
                Case Study
              </span>
              <span className="px-2 py-0.5 bg-orange-500/20 text-orange-300 text-[10px] font-medium rounded-full">
                {category}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 text-zinc-200 text-xs font-medium rounded-full transition-all"
              >
                ← Back to 3D Stage
              </button>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700/50 text-zinc-300 hover:text-white text-xl rounded-full transition-all"
                aria-label="Close"
              >
                ×
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8 overflow-y-auto max-h-[calc(90vh-80px)]">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.08 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8"
            >
              {/* Left/Center: Main Visual Showcase (8 cols) */}
              <div className="lg:col-span-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.12 }}
                  className="relative group"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/50">
                    <img
                      src={thumbnailUrl}
                      alt={title || "Project preview"}
                      className="w-full h-auto object-cover"
                    />
                    {/* Subtle glass border glow */}
                    <div className="absolute inset-0 rounded-2xl border border-orange-500/10 pointer-events-none" />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-zinc-950/50 via-transparent to-transparent pointer-events-none" />
                  </div>
                </motion.div>
              </div>

              {/* Right Rail: Vertical KPI Stats Stack (4 cols) */}
              <div className="lg:col-span-4">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.18 }}
                  className="space-y-5"
                >
                  {kpis.map((kpi, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.22 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      className="bg-zinc-900/60 border border-zinc-800/50 rounded-xl p-5 md:p-6 text-center"
                    >
                      <div className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-none mb-1.5">
                        {kpi.value}
                      </div>
                      <div className="text-[11px] font-mono text-zinc-500/90 tracking-wider uppercase">
                        {kpi.label}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* Editorial Detail & Action Strip (Bottom Half - 2 Columns) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26, delay: 0.25 }}
              className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Left Column: Title, Category, Tags, CTA */}
              <div className="space-y-5 md:space-y-6">
                <div>
                  <span className="text-[10px] font-mono text-orange-400/80 tracking-widest uppercase mb-2 block">
                    {projectType === "client" ? "Client Work" : projectType === "github" ? "Open Source" : "Creator Content"}
                  </span>
                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight"
                  >
                    {title}
                  </motion.h1>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="text-zinc-400 text-base md:text-lg leading-relaxed"
                >
                  {description}
                </motion.div>

                {/* Tech/Creative Tags */}
                {techStack && techStack.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-wrap gap-2"
                  >
                    {techStack.slice(0, 8).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-zinc-800/50 border border-zinc-700/50 text-zinc-300 text-[11px] font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </motion.div>
                )}

                {/* External Redirect CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col sm:flex-row gap-3 mt-2"
                >
                  {externalLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-zinc-950 font-semibold text-sm transition-all shadow-lg shadow-orange-500/20"
                    >
                      {link.label}
                      <span className="text-base">{link.icon}</span>
                    </a>
                  ))}
                </motion.div>
              </div>

              {/* Right Column: Proof Bullets / Extended Detail */}
              <div className="space-y-4">
                <motion.h3
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[10px] font-mono text-orange-400/80 tracking-widest uppercase mb-4"
                >
                  Proof &amp; Outcomes
                </motion.h3>
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-3 text-zinc-300 leading-relaxed"
                >
                  {projectType === "client" && activeProject && (
                    <>
                      <p>• {activeProject.metric}</p>
                      <p>• {activeProject.scope}</p>
                      {activeProject.techStack && (
                        <p>• Tech: {activeProject.techStack.join(", ")}</p>
                      )}
                    </>
                  )}
                  {projectType === "github" && githubProject && (
                    <>
                      <p>• {githubProject.problem}</p>
                      <p>• {githubProject.architectureHighlight}</p>
                      <p>• Stack: {githubProject.stack.join(", ")}</p>
                    </>
                  )}
                  {projectType === "creator" && creatorPiece && (
                    <>
                      <p>• {creatorPiece.metrics}</p>
                      <p>• {creatorPiece.description}</p>
                      <p>• Gear: {creatorPiece.gearOrStack.join(", ")}</p>
                    </>
                  )}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}