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

// --- Shared Curved Geometry Helper ---
function createCurvedTileGeometry(width: number, height: number, bendRadius: number) {
  const geo = new THREE.PlaneGeometry(width, height, 20, 1);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const theta = x / bendRadius;
    pos.setX(i, bendRadius * Math.sin(theta));
    pos.setZ(i, bendRadius * (1 - Math.cos(theta)));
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

  // Radii & Placement Math
  const row = item.row;
  const angle = (item.indexInRow / 8) * (Math.PI * 2) + cylinderYaw;

  const currentRadius = THREE.MathUtils.lerp(
    row === 0 ? 5.45 : row === 1 ? 4.15 : 2.95,
    8.4,
    easedProgress
  );

  const currentY = THREE.MathUtils.lerp(
    row === 0 ? 0.75 : row === 1 ? 0.0 : -0.75,
    row === 0 ? 2.25 : row === 1 ? 0.0 : -2.25,
    easedProgress
  );

  const currentScale = THREE.MathUtils.lerp(
    row === 0 ? 0.62 : row === 1 ? 0.48 : 0.35,
    1.0,
    easedProgress
  );

  const currentTileTiltX = THREE.MathUtils.lerp(-Math.PI * 0.44, 0.0, easedProgress);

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

// --- Shader Backdrop Component ---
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
      materialRef.current.uniforms.uProgress.value = easedProgress;
    }
  });

  return (
    <mesh position={[0, 0, 0]}>
      <sphereGeometry args={[12.5, 32, 32]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        side={THREE.BackSide}
        transparent
        vertexShader={`
          varying vec2 vUv;
          varying vec3 vPosition;
          void main() {
            vUv = uv;
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uProgress;
          varying vec2 vUv;
          varying vec3 vPosition;

          void main() {
            float dist = length(vUv - vec2(0.5));
            float wave1 = sin(dist * 14.0 - uTime * 0.7) * 0.5 + 0.5;
            float wave2 = cos(dist * 9.0 + uTime * 0.4) * 0.5 + 0.5;
            float wave = mix(wave1, wave2, 0.5);

            // uProgress = 0: Deep obsidian (#0B090B) with bronze wave (#5C2814 -> #B45326)
            vec3 topColor0 = vec3(0.043, 0.035, 0.043);
            vec3 waveColor0 = mix(vec3(0.36, 0.157, 0.078), vec3(0.705, 0.325, 0.15), wave);
            vec3 color0 = mix(waveColor0, topColor0, dist * 1.8);

            // uProgress = 1: Obsidian top (#140705) to burnt terracotta (#8A3010 -> #EA580C)
            vec3 topColor1 = vec3(0.078, 0.027, 0.02);
            vec3 wallColor1 = mix(vec3(0.54, 0.188, 0.063), vec3(0.918, 0.345, 0.047), wave * 0.8 + 0.2);
            vec3 color1 = mix(wallColor1, topColor1, clamp(vPosition.y / 12.0 + 0.5, 0.0, 1.0));

            vec3 finalColor = mix(color0, color1, uProgress);
            gl_FragColor = vec4(finalColor, 1.0);
          }
        `}
      />
    </mesh>
  );
}

// --- Terracotta Lit Floor Mound Component ---
function TerracottaFloor({ easedProgress }: { easedProgress: number }) {
  return (
    <mesh position={[0, -3.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[9.5, 64]} />
      <meshBasicMaterial
        color="#7C2D12"
        transparent
        opacity={easedProgress * 0.85}
        side={THREE.DoubleSide}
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
}: {
  targetProgressRef: React.MutableRefObject<number>;
  hudProgress: number;
  setHudProgress: (p: number) => void;
  activeCategory: string;
  cylinderYaw: number;
  setCylinderYaw: React.Dispatch<React.SetStateAction<number>>;
  onTileClick: (id: string) => void;
  onTileHover: (title: string | null) => void;
}) {
  const { camera } = useThree();
  const currentProgressRef = useRef(0);
  const tileItems = usePortfolioTiles();

  // Shared geometry calculation
  const curvedGeo = useMemo(() => createCurvedTileGeometry(5.4, 1.88, 8.4), []);

  useEffect(() => {
    return () => {
      curvedGeo.dispose();
    };
  }, [curvedGeo]);

  useFrame((state, delta) => {
    // Damping scroll progress
    const cur = currentProgressRef.current;
    const target = targetProgressRef.current;
    const newProgress = THREE.MathUtils.damp(cur, target, 4.5, delta);
    currentProgressRef.current = newProgress;
    setHudProgress(newProgress);

    // Ease function
    const t = newProgress;
    const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    // Camera Flight Path
    if (e < 0.5) {
      // Top concentric landing view
      const camY = THREE.MathUtils.lerp(12.8, 4.0, e * 2);
      const camZ = THREE.MathUtils.lerp(0.15, 0.0, e * 2);
      camera.position.set(0, camY, camZ);
      camera.lookAt(0, 0, 0);
      (camera as THREE.PerspectiveCamera).fov = THREE.MathUtils.lerp(50, 56, e * 2);
    } else {
      // Inside cylinder view
      const localE = (e - 0.5) * 2;
      const camY = THREE.MathUtils.lerp(4.0, -0.15, localE);
      const camZ = THREE.MathUtils.lerp(0.0, 0.0, localE);
      camera.position.set(0, camY, camZ);
      camera.lookAt(0, 0.10, -8.4);
      (camera as THREE.PerspectiveCamera).fov = THREE.MathUtils.lerp(56, 60, localE);
    }
    camera.updateProjectionMatrix();

    // Continuous row drift
    setCylinderYaw((prev) => prev + delta * 0.02);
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
          camera={{ position: [0, 12.8, 0.15], fov: 50, near: 0.1, far: 120 }}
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
          className="text-center max-w-xl transition-opacity duration-500"
          style={{
            opacity: Math.max(0, 1 - hudProgress * 2.8),
            transform: `scale(${1 - hudProgress * 0.2})`,
          }}
        >
          <p className="text-2xl md:text-3xl text-white/95 font-sans leading-relaxed tracking-tight">
            I&apos;m <span className="italic font-serif text-orange-200">Kai Vance.</span>
            <br />
            A <span className="italic font-serif text-orange-200">creative</span> technologist.
          </p>
        </div>

        {/* Side Micro Copy (Step 1 Top View Only) */}
        <div
          className="hidden md:flex fixed inset-x-0 top-1/2 -translate-y-1/2 justify-between px-12 transition-opacity duration-500"
          style={{ opacity: Math.max(0, 1 - hudProgress * 2.8) }}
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
          {hudProgress < 0.35 && (
            <button
              onClick={() => {
                targetProgressRef.current = 1.0;
              }}
              className="text-xs font-mono tracking-[0.25em] text-zinc-400 hover:text-white uppercase transition-all bg-white/5 border border-white/10 px-6 py-2.5 rounded-full backdrop-blur-md"
            >
              SCROLL TO ENTER ↓
            </button>
          )}

          {/* Floating Tile Title Pill */}
          {hoveredTitle && (
            <div className="bg-zinc-900/90 border border-zinc-700/50 text-white text-xs px-4 py-1.5 rounded-full shadow-lg backdrop-blur font-mono animate-fade-in">
              {hoveredTitle}
            </div>
          )}

          {/* Bottom Category Filter Pills (Visible Inside Cylinder) */}
          {hudProgress > 0.65 && (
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
          )}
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
