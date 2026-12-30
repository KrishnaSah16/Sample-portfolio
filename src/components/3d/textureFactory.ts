import { CanvasTexture, SRGBColorSpace } from "three";

interface ProjectData {
  id?: string;
  title?: string;
  name?: string;
  description?: string;
  liveUrl?: string;
  githubUrl?: string;
  watchUrl?: string;
  previewGradient?: string;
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
 * Creates bright, vivid visual mockups for thumbnails.
 */
export const textureFactory = (project: ProjectData, type: TextureType): CanvasTexture => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvasWidth = 1024 * dpr;
  const canvasHeight = 640 * dpr;

  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext("2d")!;

  // Clear with transparent background
  ctx.fillStyle = "transparent";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Generate visual based on project type with bright, vivid colors
  switch (type) {
    case "client":
      // Bright light-mode client website mockup
      const gradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
      gradient.addColorStop(0, "#0EA5E9"); // Bright cyan
      gradient.addColorStop(0.5, "#6366F1"); // Indigo
      gradient.addColorStop(1, "#8B5CF6"); // Violet
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Add browser chrome highlight
      ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
      ctx.fillRect(0, 0, canvasWidth, 60);

      // Add title text in white
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold " + (24 * dpr) + "px Space Grotesk, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(project.title || "Client Project", canvasWidth / 2, 60 * dpr);
      break;

    case "github":
      // Rich GitHub repo card with green contribution grids
      ctx.fillStyle = "#0D1117";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Contribution sparkline bars
      ctx.fillStyle = "#2EA043";
      for (let i = 0; i < 12; i++) {
        const barHeight = 20 + Math.sin(i * 0.5) * 20;
        const barX = 50 + i * 65;
        ctx.fillStyle = i % 2 === 0 ? "#2EA043" : "#4FC3F7";
        ctx.fillRect(barX, 380 - barHeight, 40, barHeight);
      }

      // Star badge
      ctx.fillStyle = "#FFD700";
      ctx.beginPath();
      ctx.arc(canvasWidth - 80, 80, 25, 0, Math.PI * 2);
      ctx.fill();

      // Star icon
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold " + (14 * dpr) + "px Space Grotesk, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("★", canvasWidth - 80, 85);

      // Name
      ctx.fillStyle = "#FFFFFF";
      ctx.font = (16 * dpr) + "px Space Grotesk, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(project.name || "GitHub Repo", canvasWidth / 2, 50);

      // Stats row
      ctx.fillStyle = "#58A6FF";
      ctx.font = (14 * dpr) + "px Space Grotesk, sans-serif";
      ctx.fillText(project.stars || "4.8k", canvasWidth - 150, 120);
      ctx.fillText("stars", canvasWidth - 150, 140);

      break;

    case "creator":
      // Bright YouTube/Instagram/creator visual
      if (project.platform === "YouTube" || (project.title && project.title.includes("YouTube"))) {
        // YouTube dark player frame with red accents
        ctx.fillStyle = "#18181B";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // Play triangle (red/amber)
        ctx.fillStyle = "#FF0000";
        ctx.beginPath();
        ctx.moveTo(canvasWidth / 2 - 20 * dpr, 100 * dpr);
        ctx.lineTo(canvasWidth / 2 - 20 * dpr, (canvasHeight / dpr) - 100 * dpr);
        ctx.lineTo(canvasWidth / 2 + 50 * dpr, canvasHeight / (2 * dpr));
        ctx.closePath();
        ctx.fill();

        // View count
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold " + (18 * dpr) + "px Space Grotesk, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(project.metrics || "340K Views", canvasWidth / 2, canvasHeight - 80 * dpr);
      } else {
        // Instagram grid/frame
        ctx.fillStyle = "#838586";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // Grid lines
        ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
        ctx.lineWidth = 1;
        for (let i = 1; i < 3; i++) {
          ctx.beginPath();
          ctx.moveTo((canvasWidth * i) / 3, 0);
          ctx.lineTo((canvasWidth * i) / 3, canvasHeight);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(0, (canvasHeight * i) / 3);
          ctx.lineTo(canvasWidth, (canvasHeight * i) / 3);
          ctx.stroke();
        }

        // Title
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold " + (16 * dpr) + "px Space Grotesk, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(project.title || "Creator Piece", canvasWidth / 2, canvasHeight / 2);
      }
      break;

    case "linkedin":
    case "skill":
    default:
      // Clean skill/radar chart visual
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      const radius = Math.min(centerX, centerY) * 0.35;

      // Background
      ctx.fillStyle = "#1A1A1E";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Radar chart lines
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
        ctx.stroke();
      }

      // Skill markers
      ctx.fillStyle = "#FFD700";
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const distance = radius * 0.75;
        ctx.beginPath();
        ctx.arc(centerX + Math.cos(angle) * distance, centerY + Math.sin(angle) * distance, 6 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Title
      ctx.fillStyle = "#FFFFFF";
      ctx.font = (14 * dpr) + "px Space Grotesk, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(project.title || project.name || project.title || "Skill", canvasWidth / 2, canvasHeight - 40);
      break;
  }

  // Create THREE.CanvasTexture with proper color space
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.colorSpace = SRGBColorSpace;

  return texture;
};