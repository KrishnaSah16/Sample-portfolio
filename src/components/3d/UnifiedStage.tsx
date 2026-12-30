"use client";

import { useRef, useEffect, useState, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CLIENT_PROJECTS } from "@/data/portfolio";
import { GITHUB_PROJECTS } from "@/data/portfolio";
import { CREATOR_PIECES } from "@/data/portfolio";
import { textureFactory } from "./textureFactory";

interface UnifiedStageProps {
  onBack: () => void;
  onTileClick: (itemId: string) => void;
  scrollProgress?: number;
  setScrollProgress?: React.Dispatch<React.SetStateAction<number>>;
}

export default function UnifiedStage({
  onBack,
  onTileClick,
  scrollProgress = 0,
  setScrollProgress,
}: UnifiedStageProps) {
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const [progress, setProgress] = useState(0);
  const actualProgress = setScrollProgress ? scrollProgress : progress;

  // Mouse wheel and keyboard controls
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.01 : -0.01;
      if (setScrollProgress) {
        setScrollProgress((prev: number) => Math.max(0, Math.min(1, prev + delta)));
      }
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (setScrollProgress) {
          setScrollProgress((prev: number) => Math.min(1, prev + 0.1));
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (setScrollProgress) {
          setScrollProgress((prev: number) => Math.max(0, prev - 0.1));
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKey);
    };
  }, [setScrollProgress]);

  // Calculate ring position and scale based on scroll
  const ringYScale = useMemo(() => {
    if (actualProgress < 0.35) return 0;
    if (actualProgress < 0.65) return (actualProgress - 0.35) / 0.30;
    return 1;
  }, [actualProgress]);

  const ringRotation = useMemo(() => {
    if (actualProgress < 0.35) return actualProgress * Math.PI * 2;
    return actualProgress * Math.PI * 2 * 2; // Faster rotation in Act 2
  }, [actualProgress]);

  // Camera animation based on scroll progress
  useFrame(() => {
    if (!cameraRef.current) return;

    const t = actualProgress;

    if (t < 0.35) {
      // Act 1: Camera approaching ring
      const approachT = t / 0.35;
      cameraRef.current!.position.set(0, 0, THREE.MathUtils.lerp(10.5, 0, approachT));
      cameraRef.current!.fov = THREE.MathUtils.lerp(50, 45, approachT);
      cameraRef.current!.updateProjectionMatrix();
    } else if (t < 0.65) {
      // Act 1->2: Transition through ring
      const transitionT = (t - 0.35) / 0.30;
      cameraRef.current!.position.set(0, 0, 0);
      cameraRef.current!.fov = THREE.MathUtils.lerp(45, 58, transitionT);
      cameraRef.current!.updateProjectionMatrix();
    } else {
      // Act 2: Inside cylinder
      const lookT = t;
      cameraRef.current!.position.set(0, 0, 0);
      cameraRef.current!.fov = 58;
      cameraRef.current!.updateProjectionMatrix();
    }
  });

  // Combine all items for cycling
  const allItems = useMemo(() => {
    const items: Array<{ id: string; title: string; description?: string; liveUrl?: string; url?: string; type: string; problem?: string; watchUrl?: string; platform?: string; metrics?: string; stars?: string }> = [];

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
      type: 'github',
      stars: p.stars,
      metrics: p.stars
    }));
    CREATOR_PIECES.forEach(p => items.push({
      id: p.id,
      title: p.title,
      description: p.description,
      watchUrl: p.watchUrl,
      type: 'creator',
      platform: p.platform,
      metrics: p.metrics
    }));
    return items;
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#07070A] overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 10.5], fov: 50 }}
        onCreated={({ camera }) => { cameraRef.current = camera as THREE.PerspectiveCamera; }}
      >
        {/* Terracotta/amber horizon background shader */}
        <group>
          {/* Interior backdrop sphere */}
          <mesh rotation-x={-Math.PI / 2}>
            <sphereGeometry args={[15, 64, 1]} />
            <shaderMaterial
              args={[{
                uniforms: {
                  topColor: { value: new THREE.Color("#0A0707") },
                  midColor: { value: new THREE.Color("#3B1308") },
                  bottomColor: { value: new THREE.Color("#C2410C") }
                },
                vertexShader: `
                  varying vec2 vUv;
                  void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                  }
                `,
                fragmentShader: `
                  uniform vec3 topColor;
                  uniform vec3 midColor;
                  uniform vec3 bottomColor;
                  varying vec2 vUv;
                  void main() {
                    float t = smoothstep(0.0, 0.5, vUv.y);
                    vec3 color = mix(midColor, bottomColor, t);
                    t = smoothstep(0.5, 1.0, vUv.y);
                    color = mix(color, topColor, t);
                    gl_FragColor = vec4(color, 0.8);
                  }
                `,
                transparent: true,
                side: THREE.DoubleSide,
                toneMapped: false
              }]}
            />
          </mesh>

          {/* Terracotta floor disc at y = -3.8 */}
          <mesh rotation-x={Math.PI / 2} position={[0, -3.8, 0]}>
            <cylinderGeometry args={[12, 12, 0.1, 32]} />
            <meshBasicMaterial
              color="#C2410C"
              transparent
              opacity={0.3}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Circular Portal Ring (Act 1) */}
        <group position={[0, 0, 0]}>
          <mesh rotation-x={-Math.PI / 2} rotation-z={ringRotation}>
            <cylinderGeometry args={[3, 3, 0.2, 32]} />
            <meshBasicMaterial
              side={THREE.BackSide}
              color="#07070A"
              transparent
              opacity={0.95}
              toneMapped={false}
            />
          </mesh>

          {/* 16 Bright Curved Tiles around the ring */}
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            const x = Math.cos(angle) * 3.1;
            const z = Math.sin(angle) * 3.1;

            return (
              <mesh
                key={i}
                position={[x, 0.1, z]}
                rotation-z={-angle}
                onClick={(e) => {
                  e.stopPropagation();
                  const projectId = allItems[i]?.id;
                  if (projectId) onTileClick(projectId);
                }}
              >
                <cylinderGeometry args={[0.45, 0.45, 0.15, 16]} />
                <meshBasicMaterial
                  side={THREE.BackSide}
                  map={textureFactory({ title: allItems[i]?.title || `Tile ${i}` }, "client" as any)}
                  transparent
                  opacity={0.9}
                  toneMapped={false}
                />
              </mesh>
            );
          })}
        </group>

        {/* Centered Editorial Text (Act 1) */}
        <mesh position={[0, 1.2, 0]}>
          <meshBasicMaterial color="white" toneMapped={false} />
          <circleGeometry args={[0.01, 32]} />
        </mesh>

        {/* 3-Row Cylinder Wall (Act 2) */}
        <group position={[0, 0, 0]}>
          {/* Row 1: Skills & GitHub - drifts right */}
          <group position={[0, 2.35, 0]} rotation-x={-Math.PI / 2}>
            {allItems.slice(0, 12).map((item, i) => {
              const rowAngle = (i / 12) * Math.PI * 2;
              const radius = 9.2;
              const x = Math.cos(rowAngle) * radius;
              const z = Math.sin(rowAngle) * radius;

              return (
                <mesh
                  key={`r1-${item.id}`}
                  position={[x, 0, z]}
                  rotation-y={-rowAngle}
                  onClick={(e) => {
                    e.stopPropagation();
                    onTileClick(item.id);
                  }}
                >
                  <cylinderGeometry args={[9.2, 9.2, 1.95, 24, 1, true, rowAngle, Math.PI * 2 / 12]} />
                  <meshBasicMaterial
                    side={THREE.BackSide}
                    map={textureFactory(item, item.type as any)}
                    transparent
                    opacity={0.95}
                    toneMapped={false}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Row 2: Client Websites - drifts left */}
          <group position={[0, 0, 0]} rotation-x={-Math.PI / 2}>
            {allItems.slice(12, 24).map((item, i) => {
              const rowAngle = (i / 12) * Math.PI * 2;
              const radius = 9.2;
              const x = Math.cos(rowAngle) * radius;
              const z = Math.sin(rowAngle) * radius;

              return (
                <mesh
                  key={`r2-${item.id}`}
                  position={[x, 0, z]}
                  rotation-y={-rowAngle}
                  onClick={(e) => {
                    e.stopPropagation();
                    onTileClick(item.id);
                  }}
                >
                  <cylinderGeometry args={[9.2, 9.2, 1.95, 24, 1, true, rowAngle, Math.PI * 2 / 12]} />
                  <meshBasicMaterial
                    side={THREE.BackSide}
                    map={textureFactory(item, item.type as any)}
                    transparent
                    opacity={0.95}
                    toneMapped={false}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Row 3: Creator Content - drifts right */}
          <group position={[0, -2.35, 0]} rotation-x={-Math.PI / 2}>
            {allItems.slice(24).map((item, i) => {
              const rowAngle = (i / 12) * Math.PI * 2;
              const radius = 9.2;
              const x = Math.cos(rowAngle) * radius;
              const z = Math.sin(rowAngle) * radius;

              return (
                <mesh
                  key={`r3-${item.id}`}
                  position={[x, 0, z]}
                  rotation-y={-rowAngle}
                  onClick={(e) => {
                    e.stopPropagation();
                    onTileClick(item.id);
                  }}
                >
                  <cylinderGeometry args={[9.2, 9.2, 1.95, 24, 1, true, rowAngle, Math.PI * 2 / 12]} />
                  <meshBasicMaterial
                    side={THREE.BackSide}
                    map={textureFactory(item, item.type as any)}
                    transparent
                    opacity={0.95}
                    toneMapped={false}
                  />
                </mesh>
              );
            })}
          </group>
        </group>

        {/* Ambient lights */}
        <ambientLight intensity={0.4} color="#ffffff" />
        <directionalLight position={[5, 10, 5]} intensity={1} />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} />
      </Canvas>

      {/* Scroll cue */}
      {!setScrollProgress && actualProgress < 0.65 && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 text-center cursor-pointer z-50"
          onClick={() => setProgress(Math.min(1, actualProgress + 0.1))}
        >
          <div className="text-xs text-zinc-400 mb-2">Scroll to enter</div>
          <div className="w-8 h-12 border-2 border-zinc-600 rounded-full flex items-center justify-center">
            <div className="w-2 h-4 bg-cyan-400 rounded-full animate-pulse" />
          </div>
        </div>
      )}

      {/* Back button */}
      <button
        className="fixed top-6 left-6 z-50 px-4 py-2 rounded-xl bg-zinc-900/80 border border-zinc-800/50 text-zinc-300 hover:text-white text-sm transition-all"
        onClick={onBack}
      >
        ← Back
      </button>

      {/* Category filter pills */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 px-4 py-2 rounded-full bg-zinc-900/80 border border-zinc-800/50 backdrop-blur">
        {['All', 'Skills', 'GitHub', 'Clients', 'Creator', 'Socials'].map((cat) => (
          <button
            key={cat}
            className="px-3 py-1 rounded-full text-xs font-medium text-zinc-300 hover:text-white transition-all"
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}