"use client";

import React, { useState, useEffect, useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTexture } from "@react-three/drei";
import { motion, AnimatePresence } from "motion/react";
import {
  CLIENT_PROJECTS,
  GITHUB_PROJECTS,
  CREATOR_PIECES,
  ClientProject,
  GitHubProject,
  CreatorPiece,
} from "@/data/portfolio";
import SpotlightOverlay from "./SpotlightOverlay";

// Shared progress refs for 60fps sync across components
const globalProgressRef = { current: 0 };
const currentProgressRef = { current: 0 };

// Virtual scroll track constants
const ENTRY_SCROLL = 720;

// Shared virtual scroll refs (accessible from both outer component and SceneContent)
const virtualScrollTargetRef = { current: 0 };
const virtualScrollCurrentRef = { current: 0 };

// Map 24 unique portfolio items cleanly into rows (8 per row, NO duplicates)
export interface UnifiedTileItem {
  id: string;
  title: string;
  category: "skill" | "github" | "client" | "creator";
  thumbnailUrl: string;
  row: 0 | 1 | 2;
  indexInRow: number;
  original: ClientProject | GitHubProject | CreatorPiece;
}

function usePortfolioTiles(): UnifiedTileItem[] {
  return useMemo(() => {
    const items: UnifiedTileItem[] = [];

    // Row 0 (Top / Outer): 8 unique tiles mapped to tile-1 .. tile-8
    const row0BaseItems = [
      { id: "skill-1", title: "Technical Stack Matrix", thumbnailUrl: "/thumbnails/tile-1.webp", category: "skill" as const, original: GITHUB_PROJECTS[0] },
      { id: "skill-2", title: "Product Strategy & Systems", thumbnailUrl: "/thumbnails/tile-2.webp", category: "skill" as const, original: GITHUB_PROJECTS[1] },
      { id: "skill-3", title: "Creative Craft & Cinema", thumbnailUrl: "/thumbnails/tile-3.webp", category: "skill" as const, original: GITHUB_PROJECTS[2] },
      { id: "skill-4", title: "Soft Skills & Leadership", thumbnailUrl: "/thumbnails/tile-4.webp", category: "skill" as const, original: GITHUB_PROJECTS[3] },
      { id: GITHUB_PROJECTS[0].id, title: GITHUB_PROJECTS[0].name, thumbnailUrl: GITHUB_PROJECTS[0].thumbnailUrl, category: "github" as const, original: GITHUB_PROJECTS[0] },
      { id: GITHUB_PROJECTS[1].id, title: GITHUB_PROJECTS[1].name, thumbnailUrl: GITHUB_PROJECTS[1].thumbnailUrl, category: "github" as const, original: GITHUB_PROJECTS[1] },
      { id: GITHUB_PROJECTS[2].id, title: GITHUB_PROJECTS[2].name, thumbnailUrl: GITHUB_PROJECTS[2].thumbnailUrl, category: "github" as const, original: GITHUB_PROJECTS[2] },
      { id: GITHUB_PROJECTS[3].id, title: GITHUB_PROJECTS[3].name, thumbnailUrl: GITHUB_PROJECTS[3].thumbnailUrl, category: "github" as const, original: GITHUB_PROJECTS[3] },
    ];

    // Row 1 (Middle Hero): 8 unique tiles mapped to tile-9 .. tile-16
    const row1BaseItems = [
      { id: CLIENT_PROJECTS[0].id, title: CLIENT_PROJECTS[0].title, thumbnailUrl: CLIENT_PROJECTS[0].thumbnailUrl, category: "client" as const, original: CLIENT_PROJECTS[0] },
      { id: CLIENT_PROJECTS[1].id, title: CLIENT_PROJECTS[1].title, thumbnailUrl: CLIENT_PROJECTS[1].thumbnailUrl, category: "client" as const, original: CLIENT_PROJECTS[1] },
      { id: CLIENT_PROJECTS[2].id, title: CLIENT_PROJECTS[2].title, thumbnailUrl: CLIENT_PROJECTS[2].thumbnailUrl, category: "client" as const, original: CLIENT_PROJECTS[2] },
      { id: CLIENT_PROJECTS[3].id, title: CLIENT_PROJECTS[3].title, thumbnailUrl: CLIENT_PROJECTS[3].thumbnailUrl, category: "client" as const, original: CLIENT_PROJECTS[3] },
      { id: CLIENT_PROJECTS[4].id, title: CLIENT_PROJECTS[4].title, thumbnailUrl: CLIENT_PROJECTS[4].thumbnailUrl, category: "client" as const, original: CLIENT_PROJECTS[4] },
      { id: CLIENT_PROJECTS[5].id, title: CLIENT_PROJECTS[5].title, thumbnailUrl: CLIENT_PROJECTS[5].thumbnailUrl, category: "client" as const, original: CLIENT_PROJECTS[5] },
      { id: "client-extra-1", title: "Visio Optics", thumbnailUrl: "/thumbnails/tile-11.webp", category: "client" as const, original: CLIENT_PROJECTS[0] },
      { id: "client-extra-2", title: "Monolith Studio", thumbnailUrl: "/thumbnails/tile-15.webp", category: "client" as const, original: CLIENT_PROJECTS[1] },
    ];

    // Row 2 (Bottom / Inner): 8 unique tiles mapped to tile-17 .. tile-24
    const row2BaseItems = [
      { id: CREATOR_PIECES[0].id, title: CREATOR_PIECES[0].title, thumbnailUrl: CREATOR_PIECES[0].thumbnailUrl, category: "creator" as const, original: CREATOR_PIECES[0] },
      { id: CREATOR_PIECES[1].id, title: CREATOR_PIECES[1].title, thumbnailUrl: CREATOR_PIECES[1].thumbnailUrl, category: "creator" as const, original: CREATOR_PIECES[1] },
      { id: CREATOR_PIECES[2].id, title: CREATOR_PIECES[2].title, thumbnailUrl: CREATOR_PIECES[2].thumbnailUrl, category: "creator" as const, original: CREATOR_PIECES[2] },
      { id: CREATOR_PIECES[3].id, title: CREATOR_PIECES[3].title, thumbnailUrl: CREATOR_PIECES[3].thumbnailUrl, category: "creator" as const, original: CREATOR_PIECES[3] },
      { id: CREATOR_PIECES[4].id, title: CREATOR_PIECES[4].title, thumbnailUrl: CREATOR_PIECES[4].thumbnailUrl, category: "creator" as const, original: CREATOR_PIECES[4] },
      { id: CREATOR_PIECES[5].id, title: CREATOR_PIECES[5].title, thumbnailUrl: CREATOR_PIECES[5].thumbnailUrl, category: "creator" as const, original: CREATOR_PIECES[5] },
      { id: "creator-extra-1", title: "Instagram Profile Header", thumbnailUrl: "/thumbnails/tile-20.webp", category: "creator" as const, original: CREATOR_PIECES[0] },
      { id: "creator-extra-2", title: "LinkedIn Executive Profile", thumbnailUrl: "/thumbnails/tile-23.webp", category: "creator" as const, original: CREATOR_PIECES[1] },
    ];

    // Generate EXACTLY 8 unique slots per row (NO cycling/duplicates!)
    const rowsBaseItems = [row0BaseItems, row1BaseItems, row2BaseItems];
    rowsBaseItems.forEach((baseItems, row) => {
      for (let slotIndex = 0; slotIndex < 8; slotIndex++) {
        const baseItem = baseItems[slotIndex];
        items.push({
          id: baseItem.id,
          title: baseItem.title,
          category: baseItem.category,
          thumbnailUrl: baseItem.thumbnailUrl,
          row: row as 0 | 1 | 2,
          indexInRow: slotIndex,
          original: baseItem.original,
        });
      }
    });

    return items;
  }, []);
}

// --- Single Curved Tile Component (Mathematically Exact 8-Tile Cylinder) ---
function CurvedTile({
  item,
  geometry,
  easedProgress,
  activeCategory,
  onTileClick,
  onTileHover,
  isLandingPage,
  isHoveredTile, // true when this specific tile is hovered
}: {
  item: UnifiedTileItem;
  geometry: THREE.BufferGeometry;
  easedProgress: number;
  activeCategory: string;
  onTileClick: (id: string) => void;
  onTileHover: (title: string | null) => void;
  isLandingPage: boolean;
  isHoveredTile: boolean;
}) {
  const texture = useTexture(item.thumbnailUrl);
  const meshRef = useRef<THREE.Mesh>(null!);
  const hoverAmtRef = useRef(0);

  useEffect(() => {
    if (texture) {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  }, [texture]);

  // Category filter dimming
  const matchesCategory =
    activeCategory === "All" ||
    (activeCategory === "Skills" && item.category === "skill") ||
    (activeCategory === "GitHub" && item.category === "github") ||
    (activeCategory === "Clients" && item.category === "client") ||
    (activeCategory === "Creator" && (item.category === "creator" || item.category === "skill")) ||
    (activeCategory === "Socials" && item.category === "creator");

  const opacity = matchesCategory ? 1.0 : 0.22;

  // Exact cylinder math: R = 8.0, 8 columns, 45° per column
  // Static angle for this tile's position on the cylinder (no cylinderYaw here - parent group rotates)
  const angle = (item.indexInRow / 8) * (Math.PI * 2);
  const rowY = item.row === 0 ? 3.94 : item.row === 1 ? 0.0 : -3.94;

  // Smooth hover pop-forward animation in useFrame
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const dt = Math.min(delta, 0.05);
    const e = currentProgressRef.current;
    // Only enable hover pop-forward inside cylinder (e > 0.7)
    const targetHover = isHoveredTile && e > 0.7 ? 1 : 0;
    hoverAmtRef.current = THREE.MathUtils.damp(hoverAmtRef.current, targetHover, 10, dt);
    const hoverAmt = hoverAmtRef.current;
    // Pull tile gently inward along radial axis (scale X/Z down, Y up slightly for tactile depth)
    meshRef.current.scale.set(
      1 - hoverAmt * 0.035,
      1 + hoverAmt * 0.025,
      1 - hoverAmt * 0.035
    );
  });

  // CRITICAL: Disable hover detection on landing page (e < 0.75)
  const handlePointerOver = (ev: React.PointerEvent) => {
    if (isLandingPage) return;
    ev.stopPropagation();
    onTileHover(`${item.title} · ${item.category.toUpperCase()}`);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => {
    if (isLandingPage) return;
    onTileHover(null);
    document.body.style.cursor = "auto";
  };

  return (
    <group rotation={[0, angle, 0]}>  {/* Static angle - parent cylinder group handles rotation */}
      <mesh
        ref={meshRef}
        geometry={geometry}
        position={[0, rowY, 0]}
        rotation={[0, 0, 0]}
        scale={[1, 1, 1]}  // useFrame will animate this
        onClick={(ev) => {
          ev.stopPropagation();
          onTileClick(item.id);
        }}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <meshBasicMaterial
          map={texture}
          toneMapped={false}
          side={THREE.BackSide}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

// --- Shader Backdrop Component (Vercel Benchmark Concentric Waves + Visible Sun + Soft Rays) ---
function AtmosphericBackdrop({ easedProgress }: { easedProgress: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uLookDir: { value: new THREE.Vector3(0, 0, -1) },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      materialRef.current.uniforms.uProgress.value = globalProgressRef.current;
      // Pass camera look direction for sun positioning
      const camera = state.camera;
      const lookDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      materialRef.current.uniforms.uLookDir.value = lookDir;
    }
  });

  return (
    <mesh position={[0, 0, 0]}>
      <sphereGeometry args={[45, 48, 48]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        vertexShader={`
          varying vec3 vWorldPos;
          void main() {
            vWorldPos = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uProgress;
          uniform vec3 uLookDir;
          varying vec3 vWorldPos;

          void main() {
            vec3 dir = normalize(vWorldPos);

            // =====================
            // BUILD CAMERA-ALIGNED VIEW BASIS
            // =====================
            vec3 fwd = normalize(uLookDir);
            vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
            vec3 up = cross(right, fwd);

            // Project fragment direction onto view plane
            float sx = dot(dir, right);
            float sy = dot(dir, up);
            float frontMask = smoothstep(-0.1, 0.25, dot(dir, fwd));

            // =====================
            // SUN POSITION IN VIEW SPACE
            // =====================
            // Slightly below center (matching Short's glowing center horizon behind middle/lower column)
            vec2 sunCenter = vec2(0.0, -0.055);
            vec2 p = vec2(sx, sy) - sunCenter;
            float r = length(p);
            float ang = atan(p.y, p.x);

            // =====================
            // COLOR0: VERCEL BENCHMARK CONCENTRIC RIPPLE WAVES (e = 0)
            // =====================
            float rXZ = length(dir.xz);
            float angXZ = atan(dir.z, dir.x);

            float w1 = 0.5 + 0.5 * sin(rXZ * 36.0 - uTime * 0.75 + sin(angXZ * 3.0 + uTime * 0.25) * 0.15);
            float w2 = 0.5 + 0.5 * sin(rXZ * 18.0 + uTime * 0.4);
            float wave = mix(w1, w2, 0.35);

            vec3 obsidianDeep = vec3(0.035, 0.024, 0.027);  // #090607
            vec3 obsidianMid  = vec3(0.086, 0.039, 0.027);   // #160A07
            vec3 bronzeDark   = vec3(0.357, 0.133, 0.055);    // #5B220E
            vec3 bronzeMid    = vec3(0.659, 0.271, 0.114);     // #A8451D
            vec3 bronzeLight  = vec3(0.851, 0.408, 0.188);   // #D96830

            vec3 waveColor = mix(bronzeDark, bronzeMid, wave);
            waveColor = mix(waveColor, bronzeLight, wave * 0.5);
            vec3 color0 = mix(waveColor, obsidianMid, 0.3 + wave * 0.2);

            // Vignette to deep obsidian at edges
            float vignette0 = 1.0 - smoothstep(0.6, 1.0, rXZ);
            color0 = mix(obsidianDeep, color0, vignette0);

            // =====================
            // COLOR1: VISIBLE, SOOTHING SUNSET SUN + SOFT RAYS (e = 1)
            // =====================

            // --- Deep Moody Vignette Base (Creates Contrast Without Harsh Brightness) ---
            float edgeVignette = smoothstep(0.15, 0.95, r);
            vec3 color1Base = mix(vec3(0.30, 0.09, 0.03), vec3(0.05, 0.018, 0.012), edgeVignette);
            // Rich dark espresso-obsidian outer edges #0D0503 transitioning to warm burnt umber #4D1708 toward middle

            // --- Clearly Visible, Calm Sunset Sun Disc & Layered Halo (Exact Warm Sunset Palette) ---
            // Visible Soft Sun Orb (Clearly recognizable sun, soothing sunset peach-cream — NOT harsh yellow)
            float sunDisc = smoothstep(0.15, 0.02, r);
            float sunCoreGlow = exp(-r * 9.5);
            vec3 sunOrb = vec3(1.0, 0.80, 0.56) * (sunDisc * 0.42 + sunCoreGlow * 0.48);

            // Warm Golden-Terracotta Inner Corona (Glowing cleanly through the center tile gaps)
            vec3 sunCorona = vec3(0.92, 0.38, 0.12) * exp(-r * 3.1) * 0.68;

            // Wide Soothing Atmospheric Warmth
            vec3 sunScatter = vec3(0.72, 0.23, 0.06) * exp(-r * 1.45) * 0.42;

            // --- Visible Yet Calm Crepuscular Sun Rays ---
            float ray1 = pow(0.5 + 0.5 * sin(ang * 7.0 + uTime * 0.12), 2.5);
            float ray2 = pow(0.5 + 0.5 * sin(ang * 13.0 - uTime * 0.09 + 1.3), 3.0);
            float ray3 = pow(0.5 + 0.5 * sin(ang * 19.0 + uTime * 0.06 + 2.5), 3.0);
            float rays = ray1 * 0.48 + ray2 * 0.32 + ray3 * 0.20;

            float rayMask = smoothstep(0.04, 0.20, r) * exp(-r * 1.95);
            vec3 sunRays = vec3(0.98, 0.55, 0.24) * rays * rayMask * 0.34;

            // --- Combine all sun components ---
            vec3 rawColor1 = color1Base + (sunOrb + sunCorona + sunScatter + sunRays) * frontMask;

            // --- Gentle Soft-Knee Clamp (Keeps Sun Bright & Clearly Visible While Never Blinding) ---
            // Apply a gentle highlight knee ONLY above 0.85 (do NOT crush midtones!)
            vec3 color1 = min(rawColor1, vec3(0.85)) + max(rawColor1 - vec3(0.85), vec3(0.0)) * 0.22;

            // =====================
            // CROSS-FADE: Pure Vercel waves at e=0, Full Sun at e=1
            // =====================
            // Timing: sun ignites during dive (0.28 -> 0.86)
            float sunMix = smoothstep(0.28, 0.86, uProgress);
            vec3 finalColor = mix(color0, color1, sunMix);

            gl_FragColor = vec4(finalColor, 1.0);
          }
        `}
      />
    </mesh>
  );
}

// --- Terracotta Lit Floor Disc (with matching warm sunlit center gradient) ---
function TerracottaFloor({ easedProgress }: { easedProgress: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uLookDir: { value: new THREE.Vector3(0, 0, -1) },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const e = globalProgressRef.current;
      const floorOp = THREE.MathUtils.smoothstep(e, 0.15, 0.78) * 0.88;
      (meshRef.current.material as THREE.MeshBasicMaterial).opacity = floorOp;
      meshRef.current.visible = floorOp > 0.005;
    }
    // Update shader uniforms for sunlit highlight
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      materialRef.current.uniforms.uProgress.value = globalProgressRef.current;
      const camera = state.camera;
      const lookDir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      materialRef.current.uniforms.uLookDir.value = lookDir;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -6.25, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[9.5, 64]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        transparent={true}
        depthWrite={false}
        side={THREE.DoubleSide}
        vertexShader={`
          varying vec3 vWorldPos;
          void main() {
            vWorldPos = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uProgress;
          uniform vec3 uLookDir;
          varying vec3 vWorldPos;

          void main() {
            vec3 dir = normalize(vWorldPos);

            // Build camera-aligned basis (same as backdrop)
            vec3 fwd = normalize(uLookDir);
            vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
            vec3 up = cross(right, fwd);
            float sx = dot(dir, right);
            float sy = dot(dir, up);

            // Sun center in view space
            vec2 sunCenter = vec2(0.0, -0.055);
            vec2 p = vec2(sx, sy) - sunCenter;
            float r = length(p);

            // Base terracotta
            vec3 baseColor = vec3(0.243, 0.075, 0.027); // #3E1307 - dark terracotta base

            // Sunlit center highlight (fades in with progress) - warm terracotta-amber
            float sunMix = smoothstep(0.42, 0.88, uProgress);
            float highlight = exp(-r * 3.5) * 0.45 * sunMix;
            vec3 highlightColor = vec3(0.659, 0.263, 0.106); // #A8431B - warm terracotta-amber center

            vec3 finalColor = mix(baseColor, highlightColor, highlight);

            // Soft roll-off for eye comfort
            finalColor = finalColor / (1.0 + finalColor * 0.35);

            float alpha = 0.88 * smoothstep(0.15, 0.78, uProgress);

            gl_FragColor = vec4(finalColor, alpha);
          }
        `}
      />
    </mesh>
  );
}

// --- R3F Inner Scene Component ---
function SceneContent({
  targetProgressRef,
  hudProgress,
  setHudProgress,
  activeCategory,
  onTileClick,
  onTileHover,
  centerIntroRef,
  sideCopyRef,
  scrollCueRef,
  topViewBtnRef,
  filterBarRef,
  row0GroupRef,
  row1GroupRef,
  row2GroupRef,
  hoveredTileIdRef,
  isDraggingRef,
  mouseNormRef,
  activeItemRef,
}: {
  targetProgressRef: React.MutableRefObject<number>;
  hudProgress: number;
  setHudProgress: (p: number) => void;
  activeCategory: string;
  onTileClick: (id: string) => void;
  onTileHover: (title: string | null) => void;
  centerIntroRef: React.RefObject<HTMLDivElement | null>;
  sideCopyRef: React.RefObject<HTMLDivElement | null>;
  scrollCueRef: React.RefObject<HTMLButtonElement | null>;
  topViewBtnRef: React.RefObject<HTMLButtonElement | null>;
  filterBarRef: React.RefObject<HTMLDivElement | null>;
  row0GroupRef: React.RefObject<THREE.Group | null>;
  row1GroupRef: React.RefObject<THREE.Group | null>;
  row2GroupRef: React.RefObject<THREE.Group | null>;
  hoveredTileIdRef: React.MutableRefObject<string | null>;
  isDraggingRef: React.MutableRefObject<boolean>;
  mouseNormRef: React.MutableRefObject<{ x: number; y: number }>;
  activeItemRef: React.MutableRefObject<string | null>;
}) {
  const { camera } = useThree();
  const tileItems = usePortfolioTiles();

  // CylinderGeometry: R=8.0, height=3.60, 32 radial segments, 1 height segment, open-ended
  // thetaLength = 0.72 rad (41.25°) = 91.7% circumferential fill, 3.75° glowing seam
  // thetaStart = -0.72/2 = -0.36
  const curvedGeo = useMemo(() => {
    const geo = new THREE.CylinderGeometry(8.0, 8.0, 3.60, 32, 1, true, -0.36, 0.72);
    // Flip UV u coordinate so textures read left-to-right from inside (BackSide)
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setX(i, 1 - uv.getX(i));
    }
    uv.needsUpdate = true;
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      curvedGeo.dispose();
    };
  }, [curvedGeo]);

  // Motion refs (all inside SceneContent useFrame - no React state for high-freq values)
  const autoPhaseRef = useRef(0);
  const hoverSpeedFactorRef = useRef(1);
  const parallaxYawRef = useRef(0);
  const parallaxPitchRef = useRef(0);
  const scrollPhaseRef = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05); // Clamp to prevent tab-switch jumps

    // Read manual drag refs from window (shared with event handlers)
    const manualDragPhaseRef = (window as any).__MANUAL_DRAG_PHASE_REF__ ?? { current: 0 };
    const manualDragVelocityRef = (window as any).__MANUAL_DRAG_VELOCITY_REF__ ?? { current: 0 };

    // Damp virtual scroll crisply with silky scroll momentum (using global shared refs)
    virtualScrollCurrentRef.current = THREE.MathUtils.damp(virtualScrollCurrentRef.current, virtualScrollTargetRef.current, 7.5, dt);
    if (Math.abs(virtualScrollTargetRef.current - virtualScrollCurrentRef.current) < 0.25) {
      virtualScrollCurrentRef.current = virtualScrollTargetRef.current;
    }

    // Derive camera/HUD flight progress (0..1) directly from virtualScrollCurrentRef
    const nextProgress = THREE.MathUtils.clamp(virtualScrollCurrentRef.current / ENTRY_SCROLL, 0, 1);
    currentProgressRef.current = nextProgress;
    globalProgressRef.current = nextProgress;
    setHudProgress(nextProgress);

    // Derive scroll-driven layer rotation directly from virtualScrollCurrentRef
    scrollPhaseRef.current = virtualScrollCurrentRef.current * 0.0018;

    const e = nextProgress;
    const isLandingPage = e < 0.75;
    const isSpotlightOpen = activeItemRef.current !== null;

    // Set rotation order to YXZ for gimbal-lock-free pitch
    camera.rotation.order = "YXZ";

    // =====================
    // CAMERA PATH: Exact Vercel e=0 → Current Approved e=1
    // =====================
    let camY: number;
    if (e < 0.15) {
      camY = -0.15 + 17.65 * Math.pow(1 - e, 1.45);
    } else {
      const t = THREE.MathUtils.smoothstep(e, 0.15, 0.85);
      const vercelY = -0.15 + 17.65 * Math.pow(1 - e, 1.45);
      const currentY = THREE.MathUtils.lerp(8.6, -0.25, Math.pow(e, 1.35));
      camY = THREE.MathUtils.lerp(vercelY, currentY, t);
    }

    let camPitch: number;
    if (e < 0.15) {
      const pitchT = THREE.MathUtils.smoothstep(e, 0.18, 0.96);
      camPitch = THREE.MathUtils.lerp(-Math.PI / 2, 0.012, pitchT);
    } else {
      const pitchT = THREE.MathUtils.smoothstep(e, 0.14, 0.94);
      camPitch = THREE.MathUtils.lerp(-Math.PI / 2, 0.0, pitchT);
    }

    let camFov: number;
    if (e < 0.15) {
      camFov = THREE.MathUtils.lerp(70, 60, e / 0.15);
    } else {
      // Top View (e=0): fov=82, Inside View (e=1): fov=86
      camFov = THREE.MathUtils.lerp(82, 86, e);
    }

    // Apply base camera position/rotation (parallax will be added after)
    camera.position.set(0, camY, 0);
    camera.rotation.set(camPitch, 0, 0);
    (camera as THREE.PerspectiveCamera).fov = camFov;
    camera.updateProjectionMatrix();

    // =====================
    // MOTION PHYSICS: 3 Independent Row Groups with Opposing Rotation
    // =====================

    // 1. Continuous Smooth Ongoing Auto-Rotation
    // baseSpeed = THREE.MathUtils.lerp(0.052, 0.034, e) (gently damped toward 0.15x while hovering a tile inside the cylinder, 0 while dragging)
    // WHEN SPOTLIGHT IS OPEN: keep advancing at 0.65x so 3D thumbnails keep moving behind the blue veil
    const baseSpeed = THREE.MathUtils.lerp(0.052, 0.034, e);

    // 2. Hover slow-down factor (damp toward 0.15 when hovering inside cylinder, 0 when dragging, 1 otherwise)
    const isHoveringInside = hoveredTileIdRef.current !== null && e > 0.7;
    const hoverTarget = isDraggingRef.current ? 0 : (isHoveringInside ? 0.15 : 1);
    hoverSpeedFactorRef.current = THREE.MathUtils.damp(hoverSpeedFactorRef.current, hoverTarget, 6.0, dt);

    // 3. Advance auto phase
    // If spotlight is open, keep layers moving at 0.65x speed so background motion is visible through blue veil
    const spotlightSpeedFactor = isSpotlightOpen ? 0.65 : 1.0;
    autoPhaseRef.current += baseSpeed * hoverSpeedFactorRef.current * spotlightSpeedFactor * dt;

    // Apply rotation to row groups even when spotlight is open (so background keeps moving)
    if (row0GroupRef.current && row1GroupRef.current && row2GroupRef.current) {

      // 4. Manual inertia decay (when not actively dragging)
      if (!isDraggingRef.current) {
        manualDragPhaseRef.current += manualDragVelocityRef.current * dt;
        manualDragVelocityRef.current = THREE.MathUtils.damp(manualDragVelocityRef.current, 0, 4.2, dt);
        if (Math.abs(manualDragVelocityRef.current) < 0.0005) manualDragVelocityRef.current = 0;
      }

      // 5. Combine ALL motion sources into ONE smooth scalar totalPhase every frame
      const totalPhase = autoPhaseRef.current + scrollPhaseRef.current + manualDragPhaseRef.current;

      // Apply imperatively to each layer with distinct direction, speed multiplier, and initial phase offset
      // Row 0 (Top / Outer Ring): multiplier +1.00 (clockwise / right), initialPhase = 0.0
      // Row 1 (Middle Ring): multiplier -1.18 (counter-clockwise / left — opposite direction!), initialPhase = 0.24
      // Row 2 (Bottom / Inner Ring): multiplier +0.78 (clockwise / right at a distinct slower rate), initialPhase = -0.18
      row0GroupRef.current.rotation.y = 0.0 + totalPhase * 1.00;
      row1GroupRef.current.rotation.y = 0.24 - totalPhase * 1.18;
      row2GroupRef.current.rotation.y = -0.18 + totalPhase * 0.78;

      // 6. Subtle cursor 3D look-parallax (inside cylinder only)
      if (e > 0.5) {
        const parallaxYawTarget = -mouseNormRef.current.x * 0.055 * e;
        const parallaxPitchTarget = mouseNormRef.current.y * 0.035 * e;
        parallaxYawRef.current = THREE.MathUtils.damp(parallaxYawRef.current, parallaxYawTarget, 3.5, dt);
        parallaxPitchRef.current = THREE.MathUtils.damp(parallaxPitchRef.current, parallaxPitchTarget, 3.5, dt);
      } else {
        parallaxYawRef.current = THREE.MathUtils.damp(parallaxYawRef.current, 0, 3.5, dt);
        parallaxPitchRef.current = THREE.MathUtils.damp(parallaxPitchRef.current, 0, 3.5, dt);
      }

      // 7. Apply subtle camera look-parallax (additive to base camera rotation)
      // This keeps the sun centered because uLookDir is updated AFTER this
      camera.rotation.y += parallaxYawRef.current;
      camera.rotation.x += parallaxPitchRef.current;
    } // Close if (row0GroupRef.current...)

    // Update uLookDir AFTER camera rotation so sun stays centered
    if (state.camera) {
      const lookDir = new THREE.Vector3(0, 0, -1).applyQuaternion(state.camera.quaternion);
      // The AtmosphericBackdrop and TerracottaFloor useFrame will read this
      // We'll update their uniforms via the global refs they already use
    }

    // =====================
    // HUD CROSS-FADE (Zero Lag)
    // =====================
    const introAlpha = THREE.MathUtils.clamp(nextProgress <= 0.03 ? 1 : 1 - nextProgress / 0.38, 0, 1);
    const stageAlpha = THREE.MathUtils.clamp(nextProgress >= 0.85 ? 1 : (nextProgress - 0.58) / 0.30, 0, 1);

    if (centerIntroRef.current) {
      centerIntroRef.current.style.opacity = introAlpha.toString();
      centerIntroRef.current.style.visibility = introAlpha > 0 ? "visible" : "hidden";
      centerIntroRef.current.style.transform = `scale(${1 - nextProgress * 0.2})`;
    }

    if (sideCopyRef.current) {
      sideCopyRef.current.style.opacity = introAlpha.toString();
      sideCopyRef.current.style.visibility = introAlpha > 0 ? "visible" : "hidden";
    }

    if (scrollCueRef.current) {
      scrollCueRef.current.style.opacity = introAlpha.toString();
      scrollCueRef.current.style.visibility = introAlpha > 0 ? "visible" : "hidden";
      scrollCueRef.current.style.pointerEvents = introAlpha > 0 ? "auto" : "none";
    }

    if (topViewBtnRef.current) {
      topViewBtnRef.current.style.opacity = stageAlpha.toString();
      topViewBtnRef.current.style.visibility = stageAlpha > 0 ? "visible" : "hidden";
      topViewBtnRef.current.style.pointerEvents = stageAlpha > 0 ? "auto" : "none";
    }

    if (filterBarRef.current) {
      filterBarRef.current.style.opacity = stageAlpha.toString();
      filterBarRef.current.style.visibility = stageAlpha > 0 ? "visible" : "hidden";
      filterBarRef.current.style.pointerEvents = stageAlpha > 0 ? "auto" : "none";
    }

    // Expose read-only telemetry for Playwright verification
    if (typeof window !== "undefined") {
      (window as any).__LAYER_YAWS__ = {
        row0: row0GroupRef.current?.rotation.y ?? 0,
        row1: row1GroupRef.current?.rotation.y ?? 0,
        row2: row2GroupRef.current?.rotation.y ?? 0,
        virtualScroll: virtualScrollCurrentRef.current,
        progress: nextProgress,
      };
    }
  });

  const easedProgress =
    hudProgress < 0.5
      ? 4 * hudProgress * hudProgress * hudProgress
      : 1 - Math.pow(-2 * hudProgress + 2, 3) / 2;

  const isLandingPage = hudProgress < 0.75;

  return (
    <>
      <AtmosphericBackdrop easedProgress={easedProgress} />
      <TerracottaFloor easedProgress={easedProgress} />

      <Suspense fallback={null}>
        {/* 3 Independent Row Groups for Opposing Multi-Layer Motion - NO rotation JSX prop! */}
        <group ref={row0GroupRef}>
          {tileItems.filter((item) => item.row === 0).map((item) => (
            <CurvedTile
              key={`row-0-slot-${item.indexInRow}`}
              item={item}
              geometry={curvedGeo}
              easedProgress={easedProgress}
              activeCategory={activeCategory}
              onTileClick={onTileClick}
              onTileHover={onTileHover}
              isLandingPage={isLandingPage}
              isHoveredTile={hoveredTileIdRef.current === item.id}
            />
          ))}
        </group>
        <group ref={row1GroupRef}>
          {tileItems.filter((item) => item.row === 1).map((item) => (
            <CurvedTile
              key={`row-1-slot-${item.indexInRow}`}
              item={item}
              geometry={curvedGeo}
              easedProgress={easedProgress}
              activeCategory={activeCategory}
              onTileClick={onTileClick}
              onTileHover={onTileHover}
              isLandingPage={isLandingPage}
              isHoveredTile={hoveredTileIdRef.current === item.id}
            />
          ))}
        </group>
        <group ref={row2GroupRef}>
          {tileItems.filter((item) => item.row === 2).map((item) => (
            <CurvedTile
              key={`row-2-slot-${item.indexInRow}`}
              item={item}
              geometry={curvedGeo}
              easedProgress={easedProgress}
              activeCategory={activeCategory}
              onTileClick={onTileClick}
              onTileHover={onTileHover}
              isLandingPage={isLandingPage}
              isHoveredTile={hoveredTileIdRef.current === item.id}
            />
          ))}
        </group>
      </Suspense>
    </>
  );
}

// --- Main Outer Component ---
export default function UnifiedStage() {
  const tileItems = usePortfolioTiles();
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [hudProgress, setHudProgress] = useState(0);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);

  // HUD DOM refs for zero-lag cross-fade
  const centerIntroRef = useRef<HTMLDivElement>(null);
  const sideCopyRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);
  const topViewBtnRef = useRef<HTMLButtonElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef(0);

  // Refs for motion physics (mirrored from state for event handlers)
  const activeItemRef = useRef(activeItem);
  const hudProgressRef = useRef(hudProgress);
  const hoveredTileIdRef = useRef<string | null>(null);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const dragDistanceRef = useRef(0);
  const lastMouseXRef = useRef(0);
  const lastMouseYRef = useRef(0);
  const lastDragTimeRef = useRef(0);
  const mouseNormRef = useRef({ x: 0, y: 0 });
  const row0GroupRef = useRef<THREE.Group>(null);
  const row1GroupRef = useRef<THREE.Group>(null);
  const row2GroupRef = useRef<THREE.Group>(null);

  // Keep refs in sync with state
  useEffect(() => { activeItemRef.current = activeItem; }, [activeItem]);
  useEffect(() => { hudProgressRef.current = hudProgress; }, [hudProgress]);

  // Expose activeItem globally for SceneContent's isSpotlightOpen check
  useEffect(() => {
    (window as any).__ACTIVE_ITEM__ = activeItem;
  }, [activeItem]);

  // Global mouse wheel, drag, and keyboard listeners
  useEffect(() => {
    // Shared refs for manual drag/yaw (accessible from event handlers)
    const manualDragPhaseRef = { current: 0 };
    const manualDragVelocityRef = { current: 0 };

    const handleWheel = (e: WheelEvent) => {
      if (activeItemRef.current) return; // Pause wheel while SpotlightOverlay is open

      // Attach to window with passive: false and preventDefault so browser scroll bounce never steals wheel events
      e.preventDefault();

      // Normalize deltaY cleanly across mouse wheels & trackpads
      const dy = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      const clampedDy = THREE.MathUtils.clamp(dy, -220, 220);

      if (Math.abs(e.deltaY) >= Math.abs(e.deltaX) && !e.shiftKey) {
        // Vertical Wheel / Two-Finger Scroll: update virtual scroll target (NO upper limit)
        virtualScrollTargetRef.current = Math.max(0, virtualScrollTargetRef.current + clampedDy);
      } else {
        // Horizontal Trackpad Swipe or Shift + Wheel: inject velocity when inside cylinder
        const insideCylinder = currentProgressRef.current > 0.55 && !activeItemRef.current;
        if (insideCylinder) {
          manualDragVelocityRef.current += (e.deltaX || clampedDy) * 0.0045;
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeItemRef.current) return;
      if (e.key === "ArrowDown") {
        virtualScrollTargetRef.current = Math.max(0, virtualScrollTargetRef.current + ENTRY_SCROLL * 0.15);
      } else if (e.key === "ArrowUp") {
        virtualScrollTargetRef.current = Math.max(0, virtualScrollTargetRef.current - ENTRY_SCROLL * 0.15);
      } else if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && currentProgressRef.current > 0.55 && !activeItemRef.current) {
        // Arrow keys nudge velocity for smooth glide
        const dir = e.key === "ArrowLeft" ? -1 : 1;
        manualDragVelocityRef.current += dir * 1.1;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Ignore clicks on UI buttons/links
      if ((e.target as HTMLElement)?.closest("button, a")) return;
      const eProg = currentProgressRef.current;
      if (eProg > 0.55 && !activeItemRef.current) {
        isDraggingRef.current = true;
        didDragRef.current = false;
        dragDistanceRef.current = 0;
        lastMouseXRef.current = e.clientX;
        lastMouseYRef.current = e.clientY;
        lastDragTimeRef.current = performance.now();
        document.body.style.cursor = "grabbing";
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Update normalized mouse position for parallax (always track)
      mouseNormRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNormRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;

      if (isDraggingRef.current) {
        const deltaX = e.clientX - lastMouseXRef.current;
        const deltaY = e.clientY - lastMouseYRef.current;
        const now = performance.now();
        const dtSec = Math.max((now - lastDragTimeRef.current) / 1000, 0.008);

        dragDistanceRef.current += Math.hypot(deltaX, deltaY);
        if (dragDistanceRef.current > 6) {
          didDragRef.current = true;
        }

        // Convert horizontal drag to rotation + record instantaneous angular velocity
        const deltaYaw = -deltaX * 0.0042;
        manualDragPhaseRef.current += deltaYaw;
        manualDragVelocityRef.current = THREE.MathUtils.clamp(deltaYaw / dtSec, -3.5, 3.5);

        lastMouseXRef.current = e.clientX;
        lastMouseYRef.current = e.clientY;
        lastDragTimeRef.current = now;
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      // If drag was significant, suppress the click on tile
      if (didDragRef.current) {
        e.stopPropagation();
        e.preventDefault();
      }
      isDraggingRef.current = false;
      document.body.style.cursor = "auto";
    };

    const handlePointerCancel = () => {
      isDraggingRef.current = false;
      document.body.style.cursor = "auto";
    };

    // Expose manual refs to window for SceneContent useFrame access
    (window as any).__MANUAL_DRAG_PHASE_REF__ = manualDragPhaseRef;
    (window as any).__MANUAL_DRAG_VELOCITY_REF__ = manualDragVelocityRef;

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
    };
  }, []);

  const categories = ["All", "Skills", "GitHub", "Clients", "Creator", "Socials"];

  return (
    <div className="relative min-h-screen w-full bg-[#0B090B] overflow-hidden select-none">
      {/* R3F WebGL Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          // Vercel benchmark: position=[0, 17.5, 0], fov=70
          camera={{ position: [0, 17.5, 0], fov: 70, near: 0.1, far: 160 }}
        >
          <SceneContent
            targetProgressRef={targetProgressRef}
            hudProgress={hudProgress}
            setHudProgress={setHudProgress}
            activeCategory={activeCategory}
            onTileClick={(id) => {
              if (!didDragRef.current) {
                setActiveItem(id);
              }
            }}
            onTileHover={(title) => {
              if (title) {
                // Extract tile ID from hover title (format: "Title · CATEGORY")
                // We'll use a simpler approach: just track the hovered tile ID via the title
                setHoveredTitle(title);
              } else {
                setHoveredTitle(null);
                hoveredTileIdRef.current = null;
              }
            }}
            centerIntroRef={centerIntroRef}
            sideCopyRef={sideCopyRef}
            scrollCueRef={scrollCueRef}
            topViewBtnRef={topViewBtnRef}
            filterBarRef={filterBarRef}
            row0GroupRef={row0GroupRef}
            row1GroupRef={row1GroupRef}
            row2GroupRef={row2GroupRef}
            hoveredTileIdRef={hoveredTileIdRef}
            isDraggingRef={isDraggingRef}
            mouseNormRef={mouseNormRef}
            activeItemRef={activeItemRef}
          />
        </Canvas>
      </div>

      {/* Editorial HUD Overlay - pointer-events-none wrapper, pointer-events-auto on interactive elements */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col items-center justify-between p-6">
        {/* Top Navigation Header */}
        <div className="w-full max-w-7xl flex justify-between items-center pointer-events-auto">
          <div className="text-white font-sans text-sm tracking-wider font-semibold">KaiVance</div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-4 py-1.5 text-xs text-zinc-300">
              <span>Shibuya, Tokyo</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            <button className="bg-white/10 hover:bg-white/20 border border-white/15 backdrop-blur-md text-white text-xs uppercase tracking-wider px-5 py-1.5 rounded-full transition-all">
              Let&apos;s talk
            </button>

            {hudProgress > 0.65 && (
              <button
                ref={topViewBtnRef}
                onClick={() => {
                  virtualScrollTargetRef.current = 0;
                }}
                className="bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/30 text-orange-200 text-xs px-4 py-1.5 rounded-full transition-all"
              >
                ↑ Top View
              </button>
            )}
          </div>
        </div>

        {/* Step 1 Editorial Hero Copy (Fades out as scroll progress increases) */}
        <div
          ref={centerIntroRef}
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none max-w-xl"
        >
          <p className="text-2xl md:text-3xl text-white/95 font-sans leading-relaxed tracking-tight">
            I&apos;m <span className="italic font-serif text-orange-200">Kai Vance.</span>
            <br />
            A <span className="italic font-serif text-orange-200">creative</span> technologist.
          </p>
        </div>

        {/* Side Micro Copy (Step 1 Top View Only) - Vercel: text-zinc-400/80 */}
        <div
          ref={sideCopyRef}
          className="hidden md:flex fixed inset-x-0 top-1/2 -translate-y-1/2 justify-between px-12"
        >
          <div className="text-[11px] leading-relaxed text-zinc-400/80 max-w-[180px]">
            Full-stack architecture, GitHub proofs &amp; high-conversion client websites.
          </div>
          <div className="text-[11px] leading-relaxed text-zinc-400/80 max-w-[180px] text-right">
            Visual storytelling, motion craft &amp; creator ecosystems across YouTube &amp; IG.
          </div>
        </div>

        {/* Bottom CTA / Controls */}
        <div className="w-full flex flex-col items-center gap-4 pointer-events-auto">
          {/* Floating Tile Title Pill - HIDDEN on landing page (hudProgress < 0.75) */}
          {hudProgress >= 0.75 && hoveredTitle && (
            <div className="bg-zinc-900/90 border border-zinc-700/50 text-white text-xs px-4 py-1.5 rounded-full shadow-lg backdrop-blur font-mono animate-fade-in">
              {hoveredTitle}
            </div>
          )}

          {/* Inside-Cylinder HUD: Top View Button + Filter Bar + Bottom Caption */}
          <div
            ref={filterBarRef}
            className="flex flex-col items-center gap-3 w-full max-w-7xl"
          >
            {/* Bottom Category Filter Pills (Visible Inside Cylinder) */}
            <div className="flex gap-1.5 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800/60 backdrop-blur-md shadow-2xl">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? "bg-orange-500 text-white shadow-md"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Subtle Bottom-Left Caption */}
            <div className="text-[10px] font-mono text-zinc-500/90 tracking-wider uppercase">
              Drag to explore 360° · Click any preview for details
            </div>
          </div>
        </div>

        {/* Scroll to Enter CTA - Fixed at bottom center, transparent background */}
        <button
          ref={scrollCueRef}
          onClick={() => {
            virtualScrollTargetRef.current = ENTRY_SCROLL + 80;
          }}
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-20 text-[11px] tracking-[0.25em] uppercase text-white/85 hover:text-white transition-colors cursor-pointer px-4 py-2 bg-transparent border-0 shadow-none backdrop-blur-none ring-0 pointer-events-auto"
        >
          SCROLL TO ENTER ↓
        </button>
      </div>

      {/* Spotlight Overlay Modal - wrapped in AnimatePresence for entrance/exit animations */}
      <AnimatePresence mode="wait">
        {activeItem && (
          <SpotlightOverlay
            key={activeItem}
            activeItemId={activeItem}
            onClose={() => setActiveItem(null)}
            projects={CLIENT_PROJECTS}
            githubProjects={GITHUB_PROJECTS}
            creatorPieces={CREATOR_PIECES}
            tileItems={tileItems}
          />
        )}
      </AnimatePresence>
    </div>
  );
}