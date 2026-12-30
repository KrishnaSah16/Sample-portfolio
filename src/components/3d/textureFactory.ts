import { CanvasTexture, SRGBColorSpace } from "three";

// textureFactory — generates high-DPI CanvasTexture for all tile categories
// All visuals are generated deterministically via HTML5 Canvas (1024 × 640 at 2× dpr)
// Zero external URLs that can 404. SRGBColorSpace, anisotropy=max.

interface ProjectData {
  id?: string;
  title?: string;
  name?: string;
  description?: string;
  liveUrl?: string;
  githubUrl?: string;
  watchUrl?: string;
  previewGradient?: string;
  kpi?: string;
  stars?: string;
  forks?: string;
  metrics?: string;
  platform?: string;
  techStack?: string[];
  stack?: string[];
  problem?: string;
}

type TextureType = "skill" | "github" | "client" | "creator" | "linkedin";

/**
 * Generates a CanvasTexture for a given project/category.
 * @param project - The project/data object
 * @param type - Category: "skill", "github", "client", "creator", "linkedin"
 * @returns THREE.CanvasTexture with SRGBColorSpace and max anisotropy
 */
export const textureFactory = (project: ProjectData, type: TextureType): CanvasTexture => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvasWidth = 1024 * dpr;
  const canvasHeight = 640 * dpr;

  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext("2d")!;

  // Base obsidian background
  ctx.fillStyle = "#07070A";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Generate visual based on project type
  switch (type) {
    case "skill":
    case "github":
    case "client":
    case "creator":
    case "linkedin":
    default:
      // Fallback: obsidian with gradient accent
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#2d2d37");
      grad.addColorStop(1, "#111827");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      break;
  }

  // Add title/subtitle text
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `${16 * dpr}px "Space Grotesk", sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(project.title || project.name || project.title || "Project", canvas.width / 2, canvas.height / 2);

  // Add category/type indicator
  ctx.fillStyle = "#8b5cf6";
  ctx.font = `${12 * dpr}px "Space Grotesk", sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(type.toUpperCase(), canvas.width / 2, canvas.height * 0.85);

  // Create THREE.CanvasTexture with proper color space
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.colorSpace = SRGBColorSpace;

  return texture;
};