"use client";

import React, { useState, useEffect, useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTexture } from "@react-three/drei";
import {
  CLIENT_PROJECTS,
  GITHUB_PROJECTS,
  CREATOR_PIECES,
  ClientProject,
  GitHubProject,
  CreatorPiece,
} from "@/data/portfolio";
import SpotlightOverlay from "./SpotlightOverlay";

// Shared progress ref for 60fps sync across components
const globalProgressRef = { current: 0 };

// --- Shared Curved Geometry Helper ---
function createCurvedTileGeometry(width: number, height: number, bendRadius: number) {
  const geo = new THREE.PlaneGeometry(width, height, 24, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const theta = x / bendRadius;
    pos.setX(i, bendRadius * Math.sin(theta));
    pos.setZ(i, -bendRadius * Math.cos(theta));
  }
  geo.computeVertexNormals();
  return geo;
}

// Map 24 portfolio items cleanly into rows
interface UnifiedTileItem {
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

    // Row 0: Tech & GitHub Repos (8 items)
    // 4 Skills/Tech items derived or mapped
    const row0MockSkills = [
      { id: "skill-1", title: "Technical Stack Matrix", thumbnailUrl: "/thumbnails/tile-1.webp" },
      { id: "skill-2", title: "Product Strategy & Systems", thumbnailUrl: "/thumbnails/tile-2.webp" },
      { id: "skill-3", title: "Creative Craft & Cinema", thumbnailUrl: "/thumbnails/tile-3.webp" },
      { id: "skill-4", title: "Soft Skills & Leadership", thumbnailUrl: "/thumbnails/tile-4.webp" },
    ];
    row0MockSkills.forEach((sk, i) => {
      items.push({
        id: sk.id,
        title: sk.title,
        category: "skill",
        thumbnailUrl: sk.thumbnailUrl,
        row: 0,
        indexInRow: i,
        original: GITHUB_PROJECTS[0], // fallback reference
      });
    });
    GITHUB_PROJECTS.forEach((gh, i) => {
      items.push({
        id: gh.id,
        title: gh.name,
        category: "github",
        thumbnailUrl: gh.thumbnailUrl,
        row: 0,
        indexInRow: 4 + i,
        original: gh,
      });
    });

    // Row 1: 8 Client Websites
    // We have 6 client projects in portfolio.ts, add 2 duplicates/placeholders to hit 8
    CLIENT_PROJECTS.forEach((cl, i) => {
      items.push({
        id: cl.id,
        title: cl.title,
        category: "client",
        thumbnailUrl: cl.thumbnailUrl,
        row: 1,
        indexInRow: i,
        original: cl,
      });
    });
    // Extra client tiles for 8 total
    items.push({
      id: "client-extra-1",
      title: "Visio Optics",
      category: "client",
      thumbnailUrl: "/thumbnails/tile-11.webp",
      row: 1,
      indexInRow: 6,
      original: CLIENT_PROJECTS[0],
    });
    items.push({
      id: "client-extra-2",
      title: "Monolith Studio",
      category: "client",
      thumbnailUrl: "/thumbnails/tile-15.webp",
      row: 1,
      indexInRow: 7,
      original: CLIENT_PROJECTS[1],
    });

    // Row 2: 8 Creator Pieces
    CREATOR_PIECES.forEach((cr, i) => {
      items.push({
        id: cr.id,
        title: cr.title,
        category: "creator",
        thumbnailUrl: cr.thumbnailUrl,
        row: 2,
        indexInRow: i,
        original: cr,
      });
    });
    // Add 2 extra creator pieces for 8 total
    items.push({
      id: "creator-extra-1",
      title: "Instagram Profile Header",
      category: "creator",
      thumbnailUrl: "/thumbnails/tile-20.webp",
      row: 2,
      indexInRow: 6,
      original: CREATOR_PIECES[0],
    });
    items.push({
      id: "creator-extra-2",
      title: "LinkedIn Executive Profile",
      category: "creator",
      thumbnailUrl: "/thumbnails/tile-23.webp",
      row: 2,
      indexInRow: 7,
      original: CREATOR_PIECES[1],
    });

    return items;
  }, []);
}

// --- Single Curved Tile Component ---
function CurvedTile({
  item,
  geometry,
  easedProgress,
  cylinderYaw,
  activeCategory,
  onTileClick,
  onTileHover,
}: {
  item: UnifiedTileItem;
  geometry: THREE.BufferGeometry;
  easedProgress: number;
  cylinderYaw: number;
  activeCategory: string;
  onTileClick: (id: string) => void;
  onTileHover: (title: string | null) => void;
}) {
  const texture = useTexture(item.thumbnailUrl);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (texture) {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  }, [texture]);

  // Radii & Placement Math - TRUE MATHEMATICAL CYLINDER (constant radius, scale, orientation)
  const row = item.row;
  const angle = (item.indexInRow / 8) * (Math.PI * 2) + cylinderYaw;

  // Constant values for mathematically accurate rigid cylinder
  const currentRadius = 8.4;
  const currentY = row === 0 ? 2.25 : row === 1 ? 0.0 : -2.25;
  const currentScale = 1.0;
  const currentTileTiltX = 0.0;

  // Category filter dimming
  const matchesCategory =
    activeCategory === "All" ||
    (activeCategory === "Skills" && item.category === "skill") ||
    (activeCategory === "GitHub" && item.category === "github") ||
    (activeCategory === "Clients" && item.category === "client") ||
    (activeCategory === "Creator" && (item.category === "creator" || item.category === "skill")) ||
    (activeCategory === "Socials" && item.category === "creator");

  const opacity = matchesCategory ? (hovered ? 1.0 : 0.92) : 0.22;
  const hoverOffsetZ = hovered ? 0.35 : 0.0;

  return (
    <group rotation={[0, angle, 0]}>
      <mesh
        geometry={geometry}
        position={[0, currentY, -currentRadius + hoverOffsetZ]}
        rotation={[currentTileTiltX, 0, 0]}
        scale={currentScale}
        onClick={(ev) => {
          ev.stopPropagation();
          onTileClick(item.id);
        }}
        onPointerOver={(ev) => {
          ev.stopPropagation();
          setHovered(true);
          onTileHover(`${item.title} · ${item.category.toUpperCase()}`);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          onTileHover(null);
          document.body.style.cursor = "auto";
        }}
      >
        <meshBasicMaterial
          map={texture}
          toneMapped={false}
          side={THREE.DoubleSide}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

// --- Shader Backdrop Component (Concentric Cylinder Waves) ---
function AtmosphericBackdrop({ easedProgress }: { easedProgress: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
      // Read global progress directly for 60fps sync
      materialRef.current.uniforms.uProgress.value = globalProgressRef.current;
    }
  });

  return (
    <mesh position={[0, 0, 0]}>
      <sphereGeometry args={[60, 48, 48]} />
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
          varying vec3 vWorldPos;

          void main() {
            vec3 dir = normalize(vWorldPos);
            float r = length(dir.xz);
            float ang = atan(dir.z, dir.x);

            // Top View (uProgress = 0): Concentric alternating dark & warm waves
            float w1 = 0.5 + 0.5 * sin(r * 36.0 - uTime * 0.75 + sin(ang * 3.0 + uTime * 0.25) * 0.15);
            float w2 = 0.5 + 0.5 * sin(r * 18.0 + uTime * 0.4);
            float wave = mix(w1, w2, 0.35);

            // Deep obsidian / warm bronze terracotta palette
            vec3 obsidianDeep = vec3(0.035, 0.024, 0.027);  // #090607
            vec3 obsidianMid = vec3(0.086, 0.039, 0.027);   // #160A07
            vec3 bronzeDark = vec3(0.357, 0.133, 0.055);    // #5B220E
            vec3 bronzeMid = vec3(0.659, 0.271, 0.114);     // #A8451D
            vec3 bronzeLight = vec3(0.851, 0.408, 0.188);   // #D96830

            // Concentric waves: alternating obsidian and warm bronze
            vec3 waveColor = mix(bronzeDark, bronzeMid, wave);
            waveColor = mix(waveColor, bronzeLight, wave * 0.5);
            vec3 bgColor = mix(waveColor, obsidianMid, 0.3 + wave * 0.2);

            // Vignette to deep obsidian at edges
            float vignette = 1.0 - smoothstep(0.6, 1.0, r);
            vec3 finalColor = mix(obsidianDeep, bgColor, vignette);

            // Inside View (uProgress = 1): Rich warm terracotta interior gradient
            vec3 topColor1 = vec3(0.078, 0.027, 0.02);      // #140705
            vec3 midColor1 = vec3(0.541, 0.188, 0.063);     // #8A3010
            vec3 bottomColor1 = vec3(0.918, 0.345, 0.047);  // #EA580C

            float yNorm = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
            vec3 interiorColor = mix(topColor1, midColor1, yNorm);
            interiorColor = mix(interiorColor, bottomColor1, yNorm * yNorm);

            // Smooth cross-fade between top view waves and interior gradient
            vec3 resultColor = mix(finalColor, interiorColor, uProgress);
            gl_FragColor = vec4(resultColor, 1.0);
          }
        `}
      />
    </mesh>
  );
}

// --- Terracotta Lit Floor Mound Component ---
function TerracottaFloor({ easedProgress }: { easedProgress: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      const e = globalProgressRef.current;
      const floorOp = THREE.MathUtils.smoothstep(e, 0.15, 0.78) * 0.88;
      (meshRef.current.material as THREE.MeshBasicMaterial).opacity = floorOp;
      meshRef.current.visible = floorOp > 0.005;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, -3.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[9.5, 64]} />
      <meshBasicMaterial
        color="#7C2D12"
        transparent
        opacity={0}
        side={THREE.DoubleSide}
        depthWrite={false}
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
  cylinderYaw,
  setCylinderYaw,
  onTileClick,
  onTileHover,
  centerIntroRef,
  sideCopyRef,
  scrollCueRef,
  topViewBtnRef,
  filterBarRef,
}: {
  targetProgressRef: React.MutableRefObject<number>;
  hudProgress: number;
  setHudProgress: (p: number) => void;
  activeCategory: string;
  cylinderYaw: number;
  setCylinderYaw: React.Dispatch<React.SetStateAction<number>>;
  onTileClick: (id: string) => void;
  onTileHover: (title: string | null) => void;
  centerIntroRef: React.RefObject<HTMLDivElement | null>;
  sideCopyRef: React.RefObject<HTMLDivElement | null>;
  scrollCueRef: React.RefObject<HTMLButtonElement | null>;
  topViewBtnRef: React.RefObject<HTMLButtonElement | null>;
  filterBarRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { camera } = useThree();
  const currentProgressRef = useRef(0);
  const tileItems = usePortfolioTiles();

  // Shared geometry calculation - 24 horizontal segments for true cylinder
  const curvedGeo = useMemo(() => createCurvedTileGeometry(5.55, 1.90, 8.4), []);

  useEffect(() => {
    return () => {
      curvedGeo.dispose();
    };
  }, [curvedGeo]);

  useFrame((state, delta) => {
    // Damping scroll progress
    const cur = currentProgressRef.current;
    const target = targetProgressRef.current;
    let next = THREE.MathUtils.damp(cur, target, 9.5, delta);
    if (Math.abs(target - next) < 0.0015) next = target;
    currentProgressRef.current = next;
    globalProgressRef.current = next; // Sync global ref for backdrop/floor
    setHudProgress(next);

    // ONE continuous gimbal-lock-free camera path across e ∈ [0, 1]
    const e = next;

    // Set rotation order to YXZ for gimbal-lock-free pitch
    camera.rotation.order = "YXZ";

    // Smooth perspective-uniform descent along Y
    const camY = -0.15 + 17.65 * Math.pow(1 - e, 1.45);

    // Continuous smooth pitch-up (starts early so walls never leave frame)
    const pitchT = THREE.MathUtils.smoothstep(e, 0.18, 0.96);
    const camPitch = THREE.MathUtils.lerp(-Math.PI / 2, 0.012, pitchT);

    // Smooth FOV transition
    const camFov = THREE.MathUtils.lerp(70, 60, e);

    // Apply directly
    camera.position.set(0, camY, 0);
    camera.rotation.set(camPitch, 0, 0);
    (camera as THREE.PerspectiveCamera).fov = camFov;
    camera.updateProjectionMatrix();

    // Continuous row drift - rotate row groups directly (no React state re-render)
    // Row 0: clockwise, Row 1: counter-clockwise, Row 2: clockwise
    // We pass cylinderYaw multipliers to CurvedTile, so just update the base yaw
    setCylinderYaw((prev) => prev + delta * 0.02);

    // HUD cross-fade - update DOM refs directly in useFrame (zero lag)
    const introAlpha = THREE.MathUtils.clamp(1 - next / 0.38, 0, 1);
    const stageAlpha = THREE.MathUtils.clamp((next - 0.58) / 0.30, 0, 1);

    // Center intro (hollow center text)
    if (centerIntroRef.current) {
      centerIntroRef.current.style.opacity = introAlpha.toString();
      centerIntroRef.current.style.visibility = introAlpha > 0 ? "visible" : "hidden";
      centerIntroRef.current.style.transform = `scale(${1 - next * 0.2})`;
    }

    // Side micro-copy (far left/right)
    if (sideCopyRef.current) {
      sideCopyRef.current.style.opacity = introAlpha.toString();
      sideCopyRef.current.style.visibility = introAlpha > 0 ? "visible" : "hidden";
    }

    // Scroll cue button
    if (scrollCueRef.current) {
      scrollCueRef.current.style.opacity = introAlpha.toString();
      scrollCueRef.current.style.visibility = introAlpha > 0 ? "visible" : "hidden";
      scrollCueRef.current.style.pointerEvents = introAlpha > 0 ? "auto" : "none";
    }

    // Top view button
    if (topViewBtnRef.current) {
      topViewBtnRef.current.style.opacity = stageAlpha.toString();
      topViewBtnRef.current.style.visibility = stageAlpha > 0 ? "visible" : "hidden";
      topViewBtnRef.current.style.pointerEvents = stageAlpha > 0 ? "auto" : "none";
    }

    // Filter bar
    if (filterBarRef.current) {
      filterBarRef.current.style.opacity = stageAlpha.toString();
      filterBarRef.current.style.visibility = stageAlpha > 0 ? "visible" : "hidden";
      filterBarRef.current.style.pointerEvents = stageAlpha > 0 ? "auto" : "none";
    }
  });

  const easedProgress =
    hudProgress < 0.5
      ? 4 * hudProgress * hudProgress * hudProgress
      : 1 - Math.pow(-2 * hudProgress + 2, 3) / 2;

  return (
    <>
      <AtmosphericBackdrop easedProgress={easedProgress} />
      <TerracottaFloor easedProgress={easedProgress} />

      <Suspense fallback={null}>
        {tileItems.map((item) => (
          <CurvedTile
            key={item.id}
            item={item}
            geometry={curvedGeo}
            easedProgress={easedProgress}
            cylinderYaw={
              item.row === 0
                ? cylinderYaw * 1.2
                : item.row === 1
                ? -cylinderYaw * 0.9
                : cylinderYaw * 1.1
            }
            activeCategory={activeCategory}
            onTileClick={onTileClick}
            onTileHover={onTileHover}
          />
        ))}
      </Suspense>
    </>
  );
}

// --- Main Outer Component ---
export default function UnifiedStage() {
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [hudProgress, setHudProgress] = useState(0);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [cylinderYaw, setCylinderYaw] = useState(0);

  // HUD DOM refs for zero-lag cross-fade
  const centerIntroRef = useRef<HTMLDivElement>(null);
  const sideCopyRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);
  const topViewBtnRef = useRef<HTMLButtonElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastMouseXRef = useRef(0);

  // Global mouse wheel & drag listeners
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (activeItem) return; // Pause wheel while SpotlightOverlay is open

      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        // Vertical wheel for flight progress
        const delta = e.deltaY * 0.0015;
        targetProgressRef.current = THREE.MathUtils.clamp(
          targetProgressRef.current + delta,
          0.0,
          1.0
        );
      } else if (hudProgress > 0.65) {
        // Horizontal wheel for cylinder 360 yaw
        setCylinderYaw((prev) => prev + e.deltaX * 0.002);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeItem) return;
      if (e.key === "ArrowDown") {
        targetProgressRef.current = THREE.MathUtils.clamp(
          targetProgressRef.current + 0.2,
          0.0,
          1.0
        );
      } else if (e.key === "ArrowUp") {
        targetProgressRef.current = THREE.MathUtils.clamp(
          targetProgressRef.current - 0.2,
          0.0,
          1.0
        );
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (hudProgress > 0.65) {
        isDraggingRef.current = true;
        lastMouseXRef.current = e.clientX;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isDraggingRef.current && hudProgress > 0.65) {
        const deltaX = e.clientX - lastMouseXRef.current;
        lastMouseXRef.current = e.clientX;
        setCylinderYaw((prev) => prev + deltaX * 0.004);
      }
    };

    const handlePointerUp = () => {
      isDraggingRef.current = false;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [activeItem, hudProgress]);

  const categories = ["All", "Skills", "GitHub", "Clients", "Creator", "Socials"];

  return (
    <div className="relative min-h-screen w-full bg-[#0B090B] overflow-hidden select-none">
      {/* R3F WebGL Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 17.5, 0], fov: 70, near: 0.1, far: 160 }}
        >
          <SceneContent
            targetProgressRef={targetProgressRef}
            hudProgress={hudProgress}
            setHudProgress={setHudProgress}
            activeCategory={activeCategory}
            cylinderYaw={cylinderYaw}
            setCylinderYaw={setCylinderYaw}
            onTileClick={(id) => setActiveItem(id)}
            onTileHover={(title) => setHoveredTitle(title)}
            centerIntroRef={centerIntroRef}
            sideCopyRef={sideCopyRef}
            scrollCueRef={scrollCueRef}
            topViewBtnRef={topViewBtnRef}
            filterBarRef={filterBarRef}
          />
        </Canvas>
      </div>

      {/* Editorial HUD Overlay */}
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
                  targetProgressRef.current = 0.0;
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
          className="text-center max-w-xl"
        >
          <p className="text-2xl md:text-3xl text-white/95 font-sans leading-relaxed tracking-tight">
            I&apos;m <span className="italic font-serif text-orange-200">Kai Vance.</span>
            <br />
            A <span className="italic font-serif text-orange-200">creative</span> technologist.
          </p>
        </div>

        {/* Side Micro Copy (Step 1 Top View Only) */}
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
          {/* Scroll to Enter CTA */}
          <button
            ref={scrollCueRef}
            onClick={() => {
              targetProgressRef.current = 1.0;
            }}
            className="text-xs font-mono tracking-[0.25em] text-zinc-400 hover:text-white uppercase bg-white/5 border border-white/10 px-6 py-2.5 rounded-full backdrop-blur-md"
          >
            SCROLL TO ENTER ↓
          </button>

          {/* Floating Tile Title Pill */}
          {hoveredTitle && (
            <div className="bg-zinc-900/90 border border-zinc-700/50 text-white text-xs px-4 py-1.5 rounded-full shadow-lg backdrop-blur font-mono animate-fade-in">
              {hoveredTitle}
            </div>
          )}

          {/* Bottom Category Filter Pills (Visible Inside Cylinder) */}
          <div
            ref={filterBarRef}
            className="flex gap-1.5 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800/60 backdrop-blur-md shadow-2xl"
          >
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
        </div>
      </div>

      {/* Spotlight Overlay Modal */}
      {activeItem && (
        <SpotlightOverlay
          activeItemId={activeItem}
          onClose={() => setActiveItem(null)}
          projects={CLIENT_PROJECTS}
          githubProjects={GITHUB_PROJECTS}
          creatorPieces={CREATOR_PIECES}
        />
      )}
    </div>
  );
}
