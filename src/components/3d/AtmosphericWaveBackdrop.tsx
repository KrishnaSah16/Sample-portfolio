"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function AtmosphericWaveBackdrop() {
  const meshRef = useRef<THREE.Mesh>(null!);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      topColor: { value: new THREE.Color("#0B090B") },
      midColor: { value: new THREE.Color("#3F1D11") },
      accentColor: { value: new THREE.Color("#8C4726") },
      glowColor: { value: new THREE.Color("#C96E3B") },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      (meshRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -6]}>
      <planeGeometry args={[30, 30]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 topColor;
          uniform vec3 midColor;
          uniform vec3 accentColor;
          uniform vec3 glowColor;
          varying vec2 vUv;

          void main() {
            vec2 center = vec2(0.5, 0.5);
            float dist = length(vUv - center);

            // Organic wave motion
            float wave1 = sin(dist * 12.0 - uTime * 0.8) * 0.5 + 0.5;
            float wave2 = cos(dist * 8.0 + uTime * 0.5) * 0.5 + 0.5;
            float wave = mix(wave1, wave2, 0.5);

            // Gradient mix from center outward
            vec3 color = mix(glowColor, accentColor, dist * 1.5);
            color = mix(color, midColor, dist * 2.0);
            color = mix(color, topColor, dist * 2.5);

            // Add warm glowing wave highlights
            color += glowColor * wave * 0.15 * (1.0 - dist);

            gl_FragColor = vec4(color, 1.0);
          }
        `}
        toneMapped={false}
      />
    </mesh>
  );
}