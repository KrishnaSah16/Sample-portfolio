"use client";

import { useRef, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { textureFactory } from "./textureFactory";

interface ConcentricCylinderIntroProps {
  scrollProgress?: number;
}

// Client-side only check
const isClient = typeof window !== 'undefined';

export default function ConcentricCylinderIntro({
  scrollProgress = 0,
}: ConcentricCylinderIntroProps) {
  // This component must be wrapped inside Canvas
  // It should NOT be rendered directly in page.tsx outside Canvas
  return (
    <InnerConcentricCylinder scrollProgress={scrollProgress} />
  );
}

// Inner component that uses R3F hooks - must be rendered inside Canvas
function InnerConcentricCylinder({ scrollProgress }: { scrollProgress: number }) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null!);
  const { viewport, size } = useThree();

  // Calculate scroll-based camera movement
  useFrame(({ clock }) => {
    if (!cameraRef.current) return;

    const t = scrollProgress;
    const time = clock.getElapsedTime();

    // Camera movement based on scroll
    if (t < 0.5) {
      // Start position
      cameraRef.current.position.set(0, 0, 10.5);
      cameraRef.current.fov = 44;
    } else if (t < 0.85) {
      // Transition in
      const transT = (t - 0.5) / 0.35;
      cameraRef.current.position.set(0, 0, THREE.MathUtils.lerp(10.5, 0, transT));
      cameraRef.current.fov = THREE.MathUtils.lerp(44, 50, transT);
    } else {
      // Inside cylinder position
      cameraRef.current.position.set(0, 0, 0);
      cameraRef.current.fov = 50;
    }
    cameraRef.current.updateProjectionMatrix();
  });

  // Tile data
  const tiles = useMemo(() => {
    const data: Array<{ id: number; title: string; type: string; color: string }> = [];

    // Outer Ring (Ring 1) - 16 Client Websites
    for (let i = 0; i < 16; i++) {
      data.push({
        id: i,
        title: `Client Project ${i + 1}`,
        type: 'client',
        color: '#0EA5E9'
      });
    }
    // Middle Ring (Ring 2) - 14 GitHub & Skills
    for (let i = 16; i < 30; i++) {
      data.push({
        id: i,
        title: `GitHub ${i - 15}`,
        type: 'github',
        color: '#10B981'
      });
    }
    // Inner Ring (Ring 3) - 12 Creator Content
    for (let i = 30; i < 42; i++) {
      data.push({
        id: i,
        title: `Creator ${i - 29}`,
        type: 'creator',
        color: '#F59E0B'
      });
    }

    return data;
  }, []);

  return (
    <group>
      {/* Ring 1 - Outer (Client Websites) - radius 3.35, z = +0.9 */}
      <group position={[0, 0.9, 0]} rotation-x={-Math.PI / 2}>
        {tiles.slice(0, 16).map((tile, i) => {
          const angle = (i / 16) * Math.PI * 2;
          const radius = 3.35;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;

          return (
            <mesh
              key={`r1-${tile.id}`}
              position={[x, 0.05, z]}
              rotation-z={-angle}
            >
              <cylinderGeometry args={[0.22, 0.22, 0.08, 16]} />
              <meshBasicMaterial
                color={tile.color}
                transparent
                opacity={0.95}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>

      {/* Ring 2 - Middle (GitHub & Skills) - radius 2.75, z = 0 */}
      <group position={[0, 0, 0]} rotation-x={-Math.PI / 2}>
        {tiles.slice(16, 30).map((tile, i) => {
          const angle = (i / 14) * Math.PI * 2;
          const radius = 2.75;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;

          return (
            <mesh
              key={`r2-${tile.id}`}
              position={[x, 0.05, z]}
              rotation-z={-angle}
            >
              <cylinderGeometry args={[0.18, 0.18, 0.08, 16]} />
              <meshBasicMaterial
                color={tile.color}
                transparent
                opacity={0.95}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>

      {/* Ring 3 - Inner (Creator) - radius 2.18, z = -0.9 */}
      <group position={[0, -0.9, 0]} rotation-x={-Math.PI / 2}>
        {tiles.slice(30).map((tile, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const radius = 2.18;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;

          return (
            <mesh
              key={`r3-${tile.id}`}
              position={[x, 0.05, z]}
              rotation-z={-angle}
            >
              <cylinderGeometry args={[0.15, 0.15, 0.08, 16]} />
              <meshBasicMaterial
                color={tile.color}
                transparent
                opacity={0.95}
                toneMapped={false}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}