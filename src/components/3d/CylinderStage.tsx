"use client";

import { useState, useEffect, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { CLIENT_PROJECTS } from "@/data/portfolio";
import { GITHUB_PROJECTS } from "@/data/portfolio";
import { CREATOR_PIECES } from "@/data/portfolio";
import { textureFactory } from "./textureFactory";

interface CylinderStageProps {
  onBack: () => void;
  onTileClick?: (itemId: string) => void;
}

// Helper to calculate cylinder position for evenly spaced items
function getCylinderPosition(itemIndex: number, totalItems: number, radius: number, height: number): [number, number, number] {
  const angle = (itemIndex / totalItems) * Math.PI * 2;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  return [x, height, z];
}

export default function CylinderStage({
  onBack,
  onTileClick,
}: CylinderStageProps) {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);

  // Browser history sync
  useEffect(() => {
    const handlePopState = () => {
      if (activeItemId) {
        setActiveItemId(null);
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [activeItemId]);

  const handleOpenSpotlight = (itemId: string) => {
    // If onTileClick is provided (parent handles state), use it
    if (onTileClick) {
      onTileClick(itemId);
    }
    // Otherwise use local state
    setActiveItemId(itemId);
    window.history.pushState({ itemId }, '', `#item=${itemId}`);
  };

  const handleCloseSpotlight = () => {
    setActiveItemId(null);
    window.history.pushState({}, '', '/');
  };

  // Combine all projects for unified cycling
  const allItems = useMemo(() => {
    const items: Array<{ id: string; title: string; description?: string; liveUrl?: string; url?: string; type: string; problem?: string; watchUrl?: string }> = [];

    CLIENT_PROJECTS.forEach(p => items.push({
      id: p.id,
      title: p.title,
      description: p.description,
      liveUrl: p.liveUrl,
      type: 'client'
    }));
    GITHUB_PROJECTS.forEach(p => items.push({
      id: p.id,
      title: p.name || 'GitHub Project',
      problem: p.problem,
      url: p.url,
      type: 'github'
    }));
    CREATOR_PIECES.forEach(p => items.push({
      id: p.id,
      title: p.title,
      description: p.description,
      watchUrl: p.watchUrl,
      type: 'creator'
    }));

    return items;
  }, []);

  const totalItems = allItems.length;

  return (
    <div className="relative min-h-screen w-full bg-[#07070A] overflow-hidden">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} shadows>
        <ambientLight intensity={0.5} color="#07070A" />
        <directionalLight position={[5, 10, 5]} intensity={2} castShadow />
        <directionalLight position={[-5, -5, -5]} intensity={1.5} />
        <OrbitControls makeDefault enableDamping={true} dampingFactor={0.05} />

        {/* Cylindrical gallery of project tiles */}
        {allItems.map((item, index) => {
          const angle = (index / totalItems) * Math.PI * 2 - Math.PI;
          const radius = 7;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = 0;

          // Determine texture type based on item type
          const getTextureType = () => {
            switch (item.type) {
              case 'client': return 'client';
              case 'github': return 'github';
              case 'creator': return 'creator';
              default: return 'client';
            }
          };

          return (
            <group key={item.id}>
              <mesh
                position={[x, y, z]}
                rotation-y={-angle + Math.PI / 2}
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenSpotlight(item.id);
                }}
              >
                <cylinderGeometry args={[1.8, 1.8, 0.5, 16]} />
                <meshStandardMaterial
                  side={THREE.FrontSide}
                  map={textureFactory(item, getTextureType() as any)}
                  roughness={0.2}
                  metalness={0.1}
                  transparent={true}
                  opacity={0.95}
                />
              </mesh>
            </group>
          );
        })}
      </Canvas>

      {/* Spotlight Overlay when a tile is active - now handled by parent page.tsx */}

      {/* Back to Intro button */}
      <button
        className="fixed top-6 left-6 z-50 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-all"
        onClick={onBack}
      >
        ← Back to Intro
      </button>
    </div>
  );
}