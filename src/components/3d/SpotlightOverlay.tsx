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

function getProjectData(activeItemId: string, projects: ClientProject[], githubProjects: GitHubProject[], creatorPieces: CreatorPiece[], tileItems: UnifiedTileItem[]) {
  // First try to find in the original data arrays
  const activeProject = projects.find((p) => p.id === activeItemId);
  const githubProject = githubProjects.find((p) => p.id === activeItemId);
  const creatorPiece = creatorPieces.find((p) => p.id === activeItemId);

  // If not found in original arrays, check tileItems for the original reference
  let projectType: "client" | "github" | "creator" = "client";
  let resolvedOriginal: ClientProject | GitHubProject | CreatorPiece | undefined;

  if (!activeProject && !githubProject && !creatorPiece) {
    const tileItem = tileItems.find((t) => t.id === activeItemId);
    if (tileItem?.original) {
      resolvedOriginal = tileItem.original;
      // Determine type from the original
      if ('category' in resolvedOriginal && resolvedOriginal.category === 'Client') {
        projectType = "client";
      } else if ('platform' in resolvedOriginal) {
        projectType = "creator";
      } else {
        projectType = "github";
      }
    }
  } else if (activeProject) {
    projectType = "client";
    resolvedOriginal = activeProject;
  } else if (githubProject) {
    projectType = "github";
    resolvedOriginal = githubProject;
  } else {
    projectType = "creator";
    resolvedOriginal = creatorPiece;
  }

  return { projectType, activeProject, githubProject, creatorPiece, resolvedOriginal };
}

export default function SpotlightOverlay({
  activeItemId,
  onClose,
  projects,
  githubProjects,
  creatorPieces,
  tileItems,
}: SpotlightOverlayProps) {
  const { projectType, activeProject, githubProject, creatorPiece, resolvedOriginal } = getProjectData(activeItemId, projects, githubProjects, creatorPieces, tileItems);
  const resolvedProject = activeProject || githubProject || creatorPiece || resolvedOriginal;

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
    if (projectType === "client") {
      const proj = activeProject || (resolvedOriginal as ClientProject | undefined);
      if (proj) {
        const metric = proj.metric;
        const parts = metric.split("•").map((p) => p.trim());
        if (parts.length >= 3) {
          return parts.slice(0, 3).map((p) => ({ value: p.split(" ")[0], label: p.slice(p.split(" ")[0].length).trim() }));
        }
        return [
          { value: parts[0]?.split(" ")[0] || metric, label: parts[0]?.slice(parts[0].split(" ")[0].length).trim() || "Metric" },
          { value: "99/100", label: "Lighthouse" },
          { value: "1.2M+", label: "Views" },
        ];
      }
    } else if (projectType === "github") {
      const proj = githubProject || (resolvedOriginal as GitHubProject | undefined);
      if (proj) {
        return [
          { value: proj.stars, label: "Stars" },
          { value: proj.forks, label: "Forks" },
          { value: proj.lighthouse, label: "Lighthouse" },
        ];
      }
    } else if (projectType === "creator") {
      const proj = creatorPiece || (resolvedOriginal as CreatorPiece | undefined);
      if (proj) {
        const metricParts = proj.metrics.split("•").map((p) => p.trim());
        return [
          { value: metricParts[0]?.split(" ")[0] || "18M+", label: metricParts[0]?.slice(metricParts[0].split(" ")[0].length).trim() || "Views" },
          { value: metricParts[1]?.split(" ")[0] || "145K", label: metricParts[1]?.slice(metricParts[1].split(" ")[0].length).trim() || "Subs" },
          { value: proj.durationOrFormat, label: "Duration" },
        ];
      }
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
    if (projectType === "client") {
      const proj = activeProject || (resolvedOriginal as ClientProject | undefined);
      if (proj) {
        return [
          { url: proj.liveUrl, label: "Visit Live ↗" },
          { url: proj.githubUrl, label: "GitHub ↗" },
        ];
      }
    } else if (projectType === "github") {
      const proj = githubProject || (resolvedOriginal as GitHubProject | undefined);
      if (proj) {
        return [
          { url: proj.url, label: "View on GitHub ↗" },
        ];
      }
    } else if (projectType === "creator") {
      const proj = creatorPiece || (resolvedOriginal as CreatorPiece | undefined);
      if (proj) {
        return [
          { url: proj.watchUrl, label: proj.platform === "YouTube" ? "Watch on YouTube ↗" : "View on Instagram ↗" },
        ];
      }
    }
    return [];
  };

  const externalLinks = getExternalLinks();

  // Title & Category - use resolvedOriginal for extra items
  const projClient = activeProject || (projectType === "client" ? (resolvedOriginal as ClientProject | undefined) : undefined);
  const projGithub = githubProject || (projectType === "github" ? (resolvedOriginal as GitHubProject | undefined) : undefined);
  const projCreator = creatorPiece || (projectType === "creator" ? (resolvedOriginal as CreatorPiece | undefined) : undefined);

  const title = projectType === "client" ? projClient?.title : projectType === "github" ? projGithub?.name : projCreator?.title;
  const category = projectType === "client" ? projClient?.category : projectType === "github" ? "Open Source" : projCreator?.platform;
  const description = projectType === "client" ? projClient?.description : projectType === "github" ? projGithub?.problem : projCreator?.description;
  const techStack = projectType === "client" ? projClient?.techStack : projectType === "github" ? projGithub?.stack : projCreator?.gearOrStack;

  // Current tile index for top-left indicator
  const tileIndex = tileItems.findIndex((t) => t.id === activeItemId);
  const tileNumber = tileIndex >= 0 ? tileIndex + 1 : 1;
  const totalTiles = tileItems.length;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 py-10"
        style={{
          background: "radial-gradient(circle at center, rgba(10, 26, 62, 0.44) 0%, rgba(5, 14, 36, 0.68) 100%)",
          backdropFilter: "blur(5px)",
        }}
        onClick={onClose}
      >
        {/* Top-Left: Minimal Index */}
        <div className="fixed top-6 left-7" style={{ zIndex: 50 }}>
          <span className="text-[11px] font-mono tracking-[0.18em] text-blue-100/60">
            {tileNumber.toString().padStart(2, "0")} / {totalTiles}
          </span>
        </div>

        {/* Top-Right: Minimal Close Button */}
        <div className="fixed top-6 right-7" style={{ zIndex: 50 }}>
          <button
            onClick={onClose}
            className="text-xs tracking-[0.18em] uppercase text-blue-100/75 hover:text-white transition-colors flex items-center gap-1"
            style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
          >
            ← Back
          </button>
        </div>

        {/* Centered Floating Editorial Stage - ZERO opaque card wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 220, damping: 25 }}
          className="w-full max-w-[640px] flex flex-col items-stretch"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Exact Clicked Thumbnail Photo - Centered Placement & Compact Hero Size */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.91, y: 12 }}
            transition={{ type: "spring", stiffness: 220, damping: 25 }}
            className="w-full aspect-[16/10] overflow-hidden rounded-[6px] shadow-[0_24px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/10"
          >
            <img
              src={thumbnailUrl}
              alt={title || "Project preview"}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Animated 2-Column Floating Info Strip Directly Below Photo */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 220, damping: 25, delay: 0.08 }}
            className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column (md:col-span-5): Title, Category, External Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 220, damping: 25, delay: 0.14 }}
              className="md:col-span-5"
            >
              <h1 className="text-lg md:text-[20px] font-medium tracking-tight text-white leading-snug">
                {title}
              </h1>
              <p className="mt-1 text-[11.5px] text-blue-100/55">
                {category}
              </p>
              {/* Clean minimal inline external redirect links */}
              {externalLinks.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-4">
                  {externalLinks.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11.5px] font-medium text-blue-200/90 hover:text-white border-b border-blue-200/35 hover:border-white pb-0.5 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Right Column (md:col-span-7): Description + Inline Proof Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 220, damping: 25, delay: 0.22 }}
              className="md:col-span-7"
            >
              <p className="text-[12px] leading-[1.68] text-blue-50/80">
                {description}
              </p>
              {/* Subtle inline proof metrics row */}
              {kpis.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[10.5px] font-mono text-blue-200/70">
                  {kpis.map((kpi, idx) => (
                    <span key={idx}>
                      {kpi.value} {kpi.label}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}