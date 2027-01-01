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
 * Generates a full-bleed 1280x800 CanvasTexture for a given project/category.
 * Creates vibrant, edge-to-edge visual mockups like real Awwwards screenshots.
 */
export const textureFactory = (project: ProjectData, type: TextureType): CanvasTexture => {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvasWidth = 1280 * dpr;
  const canvasHeight = 800 * dpr;

  const canvas = document.createElement("canvas");
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;
  const ctx = canvas.getContext("2d")!;

  // Helper for drawing text with shadow
  const drawText = (
    text: string,
    x: number,
    y: number,
    fontSize: number,
    color: string,
    align: CanvasTextAlign = "center",
    shadow = true
  ) => {
    ctx.font = `bold ${fontSize * dpr}px "Space Grotesk", "Inter", system-ui, sans-serif`;
    ctx.textAlign = align;
    ctx.fillStyle = color;
    if (shadow) {
      ctx.shadowColor = "rgba(0, 0, 0, 0.6)";
      ctx.shadowBlur = 8 * dpr;
      ctx.shadowOffsetX = 2 * dpr;
      ctx.shadowOffsetY = 2 * dpr;
    }
    ctx.fillText(text, x, y);
    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;
  };

  // Helper for rounded rect
  const roundedRect = (x: number, y: number, w: number, h: number, r: number) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  };

  // Generate visual based on project type - FULL BLEED, VIBRANT, EDGE-TO-EDGE
  switch (type) {
    case "client": {
      // Bright light-mode editorial website mockup - full bleed
      const gradient = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
      gradient.addColorStop(0, "#F8FAFC");      // Slate 50
      gradient.addColorStop(0.15, "#FFFFFF");   // White
      gradient.addColorStop(0.5, "#F1F5F9");    // Slate 100
      gradient.addColorStop(0.85, "#E2E8F0");   // Slate 200
      gradient.addColorStop(1, "#CBD5E1");      // Slate 300
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Hero section - large architectural layout
      // Left accent bar
      ctx.fillStyle = "#0EA5E9"; // Sky 500
      ctx.fillRect(0, 0, 8 * dpr, canvasHeight);

      // Top nav bar area
      ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
      ctx.fillRect(0, 0, canvasWidth, 80 * dpr);
      ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
      ctx.fillRect(0, 80 * dpr, canvasWidth, 1 * dpr);

      // Large hero typography (left aligned, editorial style)
      drawText(project.title || "CLIENT PROJECT", 80 * dpr, 220 * dpr, 42, "#0F172A", "left");

      // Sub-headline
      ctx.font = `${20 * dpr}px "Inter", system-ui, sans-serif`;
      ctx.fillStyle = "#475569";
      ctx.textAlign = "left";
      ctx.fillText("A full-stack transformation delivering measurable growth", 80 * dpr, 280 * dpr);

      // Feature cards row (3 cards)
      const cardY = 360 * dpr;
      const cardW = 360 * dpr;
      const cardGap = 40 * dpr;
      const startX = 80 * dpr;

      for (let i = 0; i < 3; i++) {
        const cx = startX + i * (cardW + cardGap);
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        roundedRect(cx, cardY, cardW, 280 * dpr, 16 * dpr);
        ctx.shadowColor = "rgba(0, 0, 0, 0.08)";
        ctx.shadowBlur = 24 * dpr;
        ctx.shadowOffsetY = 8 * dpr;
        ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        // Card accent top
        ctx.fillStyle = i === 0 ? "#0EA5E9" : i === 1 ? "#6366F1" : "#8B5CF6";
        roundedRect(cx, cardY, cardW, 4 * dpr, 16 * dpr);
        ctx.fill();

        // Card title
        drawText(["Strategy", "Design", "Development"][i], cx + 24 * dpr, cardY + 60 * dpr, 22, "#0F172A", "left", false);

        // Card desc
        ctx.font = `${15 * dpr}px "Inter", system-ui, sans-serif`;
        ctx.fillStyle = "#64748B";
        ctx.textAlign = "left";
        ctx.fillText(
          ["Research-driven product strategy", "Pixel-perfect design systems", "Clean, scalable architecture"][i],
          cx + 24 * dpr,
          cardY + 100 * dpr
        );
      }

      // Bottom metrics bar
      ctx.fillStyle = "#0F172A";
      ctx.fillRect(0, canvasHeight - 100 * dpr, canvasWidth, 100 * dpr);
      drawText("↗ 340% Conversion Increase", 80 * dpr, canvasHeight - 40 * dpr, 18, "#F8FAFC", "left", false);
      drawText("↗ 2.8M Monthly Visitors", canvasWidth / 2, canvasHeight - 40 * dpr, 18, "#94A3B8", "center", false);
      drawText("↗ 4.9★ Client Rating", canvasWidth - 80 * dpr, canvasHeight - 40 * dpr, 18, "#F8FAFC", "right", false);
      break;
    }

    case "github": {
      // Rich GitHub repo page - full bleed dark theme with vibrant accents
      const bgGrad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
      bgGrad.addColorStop(0, "#0D1117");  // GitHub bg
      bgGrad.addColorStop(0.5, "#161B22");
      bgGrad.addColorStop(1, "#0D1117");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Top bar
      ctx.fillStyle = "rgba(22, 27, 34, 0.95)";
      ctx.fillRect(0, 0, canvasWidth, 60 * dpr);
      ctx.fillStyle = "rgba(48, 54, 61, 0.5)";
      ctx.fillRect(0, 60 * dpr, canvasWidth, 1 * dpr);

      // Repo header area
      drawText(project.name || "github-repo", 60 * dpr, 160 * dpr, 36, "#E6EDF3", "left");
      drawText("Public · MIT License · TypeScript", 60 * dpr, 210 * dpr, 16, "#8B949E", "left", false);

      // Stats row - vibrant pills
      const statsY = 260 * dpr;
      const statData = [
        { label: "Stars", value: project.stars || "4.8k", color: "#FFD700" },
        { label: "Forks", value: project.forks || "1.2k", color: "#58A6FF" },
        { label: "Watchers", value: "340", color: "#A371F7" },
        { label: "Issues", value: "12", color: "#F85149" },
      ];
      let statX = 60 * dpr;
      for (const stat of statData) {
        const pillW = 140 * dpr;
        ctx.fillStyle = stat.color + "20";
        roundedRect(statX, statsY, pillW, 48 * dpr, 24 * dpr);
        ctx.fill();
        ctx.fillStyle = stat.color;
        roundedRect(statX, statsY, pillW, 48 * dpr, 24 * dpr);
        ctx.stroke();
        drawText(stat.value, statX + pillW / 2, statsY + 32 * dpr, 20, stat.color, "center", false);
        ctx.font = `${12 * dpr}px "Inter", system-ui, sans-serif`;
        ctx.fillStyle = "#8B949E";
        ctx.textAlign = "center";
        ctx.fillText(stat.label, statX + pillW / 2, statsY + 58 * dpr);
        statX += pillW + 16 * dpr;
      }

      // Code preview area - full width
      const codeY = 360 * dpr;
      const codeH = 320 * dpr;
      ctx.fillStyle = "#010409";
      ctx.fillRect(40 * dpr, codeY, canvasWidth - 80 * dpr, codeH);
      ctx.fillStyle = "#30363D";
      ctx.fillRect(40 * dpr, codeY, canvasWidth - 80 * dpr, 1 * dpr);

      // Syntax highlighted code lines
      const codeLines = [
        { indent: 0, text: "export async function deploy(config: DeployConfig): Promise<Result> {", color: "#E6EDF3" },
        { indent: 1, text: "const client = createClient(config.credentials);", color: "#E6EDF3" },
        { indent: 1, text: "const validation = await validateSchema(config.manifest);", color: "#E6EDF3" },
        { indent: 1, text: "if (!validation.valid) throw new ValidationError(validation.errors);", color: "#F85149" },
        { indent: 1, text: "const artifacts = await buildArtifacts(config, { optimize: true });", color: "#D2A8FF" },
        { indent: 1, text: "const deployment = await client.deploy(artifacts, {", color: "#E6EDF3" },
        { indent: 2, text: "strategy: 'blue-green',", color: "#79C0FF" },
        { indent: 2, text: "healthChecks: true,", color: "#79C0FF" },
        { indent: 2, text: "rollbackOnFailure: true,", color: "#79C0FF" },
        { indent: 1, text: "});", color: "#E6EDF3" },
        { indent: 1, text: "return { success: true, url: deployment.url, version: deployment.sha };", color: "#3FB950" },
        { indent: 0, text: "}", color: "#E6EDF3" },
      ];

      ctx.font = `${13 * dpr}px "JetBrains Mono", "Fira Code", monospace`;
      ctx.textAlign = "left";
      codeLines.forEach((line, i) => {
        const y = codeY + 44 * dpr + i * 22 * dpr;
        const x = 60 * dpr + line.indent * 24 * dpr;
        ctx.fillStyle = line.color;
        ctx.fillText(line.text, x, y);
      });

      // Bottom language badges
      const langY = canvasHeight - 60 * dpr;
      const langs = ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"];
      let langX = 60 * dpr;
      for (const lang of langs) {
        ctx.fillStyle = "#21262D";
        roundedRect(langX, langY, 110 * dpr, 32 * dpr, 16 * dpr);
        ctx.fill();
        ctx.fillStyle = "#58A6FF";
        roundedRect(langX, langY, 110 * dpr, 32 * dpr, 16 * dpr);
        ctx.stroke();
        drawText(lang, langX + 55 * dpr, langY + 22 * dpr, 12, "#58A6FF", "center", false);
        langX += 120 * dpr;
      }
      break;
    }

    case "creator": {
      // YouTube / Instagram / Creator - high contrast thumbnail style
      const isYouTube = project.platform === "YouTube" || (project.title && project.title.toLowerCase().includes("youtube"));

      if (isYouTube) {
        // YouTube thumbnail style - dramatic split gradient, huge typography
        // Dark base
        ctx.fillStyle = "#0A0A0A";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // Dramatic diagonal gradient overlay
        const grad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
        grad.addColorStop(0, "rgba(255, 0, 0, 0.35)");     // YouTube Red
        grad.addColorStop(0.3, "rgba(255, 107, 0, 0.25)");  // Amber
        grad.addColorStop(0.6, "rgba(255, 193, 7, 0.15)");  // Gold
        grad.addColorStop(1, "rgba(0, 0, 0, 0.4)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // Large play button indicator (subtle)
        ctx.fillStyle = "rgba(255, 0, 0, 0.2)";
        ctx.beginPath();
        ctx.moveTo(canvasWidth * 0.85, canvasHeight * 0.2);
        ctx.lineTo(canvasWidth * 0.85, canvasHeight * 0.8);
        ctx.lineTo(canvasWidth * 0.95, canvasHeight * 0.5);
        ctx.closePath();
        ctx.fill();

        // MASSIVE display typography - edge to edge
        const title = project.title || "HOW I BUILT THIS";
        const words = title.split(" ");
        let ty = 280 * dpr;
        const maxFont = 72 * dpr;

        // Draw each word huge
        for (const word of words) {
          ctx.font = `900 ${maxFont}px "Space Grotesk", system-ui, sans-serif`;
          ctx.textAlign = "center";

          // Gradient text
          const textGrad = ctx.createLinearGradient(0, ty - maxFont, 0, ty);
          textGrad.addColorStop(0, "#FFEB3B");  // Yellow
          textGrad.addColorStop(0.5, "#FF9800"); // Orange
          textGrad.addColorStop(1, "#FF3D00");   // Red
          ctx.fillStyle = textGrad;
          ctx.fillText(word, canvasWidth / 2, ty);

          // Stroke
          ctx.strokeStyle = "rgba(0, 0, 0, 0.8)";
          ctx.lineWidth = 4 * dpr;
          ctx.strokeText(word, canvasWidth / 2, ty);

          ty += maxFont * 1.1;
        }

        // Metrics at bottom
        drawText(project.metrics || "340K VIEWS  ·  12K LIKES  ·  892 COMMENTS",
          canvasWidth / 2, canvasHeight - 100 * dpr, 20, "#FFEB3B", "center", false);

        // Channel badge
        ctx.fillStyle = "rgba(255, 0, 0, 0.9)";
        roundedRect(canvasWidth / 2 - 120 * dpr, canvasHeight - 180 * dpr, 240 * dpr, 48 * dpr, 24 * dpr);
        ctx.fill();
        drawText("KaiVance Tech", canvasWidth / 2, canvasHeight - 148 * dpr, 18, "#FFFFFF", "center", false);
      } else {
        // Instagram style - vibrant photo grid collage
        // Warm gradient base
        const igGrad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
        igGrad.addColorStop(0, "#FDF2F8");  // Pink 50
        igGrad.addColorStop(0.25, "#FCE7F3"); // Pink 100
        igGrad.addColorStop(0.5, "#FBCFE8");  // Pink 200
        igGrad.addColorStop(0.75, "#F9A8D4"); // Pink 300
        igGrad.addColorStop(1, "#F472B6");    // Pink 400
        ctx.fillStyle = igGrad;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // 3x3 photo grid - full bleed
        const gridCols = 3;
        const gridRows = 3;
        const cellW = canvasWidth / gridCols;
        const cellH = canvasHeight / gridRows;
        const gap = 4 * dpr;

        const photoColors = [
          ["#8B5CF6", "#EC4899", "#F97316"],  // Purple, Pink, Orange
          ["#06B6D4", "#22C55E", "#EAB308"],  // Cyan, Green, Yellow
          ["#EF4444", "#8B5CF6", "#06B6D4"],  // Red, Purple, Cyan
        ];

        for (let row = 0; row < gridRows; row++) {
          for (let col = 0; col < gridCols; col++) {
            const x = col * cellW + gap / 2;
            const y = row * cellH + gap / 2;
            const w = cellW - gap;
            const h = cellH - gap;

            // Photo placeholder with gradient
            const pg = ctx.createLinearGradient(x, y, x + w, y + h);
            pg.addColorStop(0, photoColors[row][col]);
            pg.addColorStop(1, photoColors[row][col] + "CC");
            ctx.fillStyle = pg;
            roundedRect(x, y, w, h, 0);
            ctx.fill();

            // Subtle overlay pattern
            ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
            for (let px = 0; px < w; px += 20 * dpr) {
              for (let py = 0; py < h; py += 20 * dpr) {
                if ((px + py) % (40 * dpr) === 0) {
                  ctx.fillRect(x + px, y + py, 8 * dpr, 8 * dpr);
                }
              }
            }
          }
        }

        // Center title overlay
        ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
        ctx.fillRect(0, canvasHeight * 0.35, canvasWidth, canvasHeight * 0.3);
        drawText(project.title || "CREATIVE DIRECTION", canvasWidth / 2, canvasHeight / 2, 36, "#FFFFFF", "center");
        drawText("Visual storytelling across platforms", canvasWidth / 2, canvasHeight / 2 + 50 * dpr, 18, "#FCE7F3", "center", false);

        // Bottom handle
        drawText("@kaivance.creative", canvasWidth / 2, canvasHeight - 60 * dpr, 16, "#FCE7F3", "center", false);
      }
      break;
    }

    case "skill":
    case "linkedin":
    default: {
      // Clean architecture/skill visual - technical editorial layout
      const bgGrad = ctx.createLinearGradient(0, 0, canvasWidth, canvasHeight);
      bgGrad.addColorStop(0, "#0F172A");  // Slate 900
      bgGrad.addColorStop(0.5, "#1E293B"); // Slate 800
      bgGrad.addColorStop(1, "#0F172A");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Grid pattern
      ctx.strokeStyle = "rgba(148, 163, 184, 0.06)";
      ctx.lineWidth = 1;
      const gridSize = 60 * dpr;
      for (let x = 0; x < canvasWidth; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvasHeight);
        ctx.stroke();
      }
      for (let y = 0; y < canvasHeight; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvasWidth, y);
        ctx.stroke();
      }

      // Central architecture diagram - radar/spider chart full bleed
      const cx = canvasWidth / 2;
      const cy = canvasHeight / 2;
      const maxR = Math.min(canvasWidth, canvasHeight) * 0.38;

      // Concentric rings
      for (let r = 1; r <= 4; r++) {
        const radius = (maxR / 4) * r;
        ctx.strokeStyle = `rgba(148, 163, 184, ${0.08 * r})`;
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Axes
      const axes = [
        { label: "ARCHITECTURE", angle: -Math.PI / 2 },
        { label: "PERFORMANCE", angle: -Math.PI / 6 },
        { label: "SCALABILITY", angle: Math.PI / 6 },
        { label: "DEVEX", angle: Math.PI / 2 },
        { label: "SECURITY", angle: (5 * Math.PI) / 6 },
        { label: "OBSERVABILITY", angle: (-5 * Math.PI) / 6 },
      ];

      ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
      ctx.lineWidth = 1 * dpr;
      axes.forEach((axis) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(axis.angle) * maxR, cy + Math.sin(axis.angle) * maxR);
        ctx.stroke();

        // Axis label
        const lx = cx + Math.cos(axis.angle) * (maxR + 40 * dpr);
        const ly = cy + Math.sin(axis.angle) * (maxR + 40 * dpr);
        drawText(axis.label, lx, ly + 6 * dpr, 11, "#94A3B8",
          axis.angle < -Math.PI / 2 || axis.angle > Math.PI / 2 ? "right" : "left", false);
      });

      // Skill polygon - vibrant fill
      const skillValues = [0.92, 0.88, 0.95, 0.9, 0.85, 0.87];
      ctx.fillStyle = "rgba(14, 165, 233, 0.25)"; // Sky 500
      ctx.beginPath();
      axes.forEach((axis, i) => {
        const r = maxR * skillValues[i];
        const x = cx + Math.cos(axis.angle) * r;
        const y = cy + Math.sin(axis.angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fill();

      // Polygon stroke
      ctx.strokeStyle = "#0EA5E9";
      ctx.lineWidth = 2.5 * dpr;
      ctx.beginPath();
      axes.forEach((axis, i) => {
        const r = maxR * skillValues[i];
        const x = cx + Math.cos(axis.angle) * r;
        const y = cy + Math.sin(axis.angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.stroke();

      // Vertex dots
      axes.forEach((axis, i) => {
        const r = maxR * skillValues[i];
        const x = cx + Math.cos(axis.angle) * r;
        const y = cy + Math.sin(axis.angle) * r;
        ctx.fillStyle = "#0EA5E9";
        ctx.beginPath();
        ctx.arc(x, y, 7 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x, y, 3 * dpr, 0, Math.PI * 2);
        ctx.fill();
      });

      // Title at top
      drawText(project.title || "SYSTEM ARCHITECTURE", canvasWidth / 2, 100 * dpr, 28, "#F8FAFC", "center");

      // Subtitle
      drawText("Full-Stack Technical Leadership · Distributed Systems · Cloud Native",
        canvasWidth / 2, 150 * dpr, 14, "#94A3B8", "center", false);

      // Bottom tech stack pills
      const stack = project.techStack || project.stack || ["TypeScript", "React", "Node.js", "PostgreSQL", "Kubernetes", "AWS"];
      let stackX = (canvasWidth - (stack.length * 130 - 16) * dpr) / 2;
      const stackY = canvasHeight - 100 * dpr;
      for (const tech of stack) {
        const pillW = (ctx.measureText(tech).width + 32) * dpr;
        ctx.fillStyle = "rgba(14, 165, 233, 0.15)";
        roundedRect(stackX, stackY, pillW, 36 * dpr, 18 * dpr);
        ctx.fill();
        ctx.fillStyle = "#0EA5E9";
        roundedRect(stackX, stackY, pillW, 36 * dpr, 18 * dpr);
        ctx.stroke();
        drawText(tech, stackX + pillW / 2, stackY + 24 * dpr, 12, "#0EA5E9", "center", false);
        stackX += pillW + 16 * dpr;
      }
      break;
    }
  }

  // Create THREE.CanvasTexture with proper color space
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  texture.colorSpace = SRGBColorSpace;

  return texture;
};