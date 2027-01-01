"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface SolarBackdropProps {
  scrollProgress: number;
}

/**
 * SolarBackdrop - Centered glowing sun with realistic volumetric crepuscular rays
 * positioned behind the 3D cylinder wall, fading in only during inside-cylinder view.
 *
 * - Large plane at distance 22 units, locked to camera's horizontal yaw
 * - depthTest=true, depthWrite=false so cylinder tiles (R=8.0) always render in front
 * - Sun core + organic radial rays GLSL shader with warm terracotta/amber palette
 * - Cross-fades in at scrollProgress 0.35-0.88 (inside view only)
 */
export function SolarBackdrop({ scrollProgress }: SolarBackdropProps) {
  const { camera } = useThree();
  const meshRef = useRef<THREE.Mesh>(null!);
  const sunOpacityRef = useRef(0);

  // Uniforms for the sun + rays shader
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSunOpacity: { value: 0 },
      uCameraYaw: { value: 0 },
    }),
    []
  );

  // Update uniforms and position/orientation each frame
  useFrame((state) => {
    const elapsed = state.clock.getElapsedTime();
    if (meshRef.current && uniforms) {
      uniforms.uTime.value = elapsed;

      // Smooth cross-fade: 0.0 at scrollProgress=0 (landing page), 1.0 at scrollProgress=1 (inside view)
      const targetOpacity = THREE.MathUtils.smoothstep(scrollProgress, 0.35, 0.88);
      uniforms.uSunOpacity.value = targetOpacity;
      sunOpacityRef.current = targetOpacity;

      // Hide mesh completely when opacity is negligible (saves GPU on landing page)
      meshRef.current.visible = targetOpacity > 0.001;

      // Lock the backdrop plane to face the camera's horizontal yaw only
      // Extract yaw from camera rotation (YXZ order)
      const yaw = camera.rotation.y;
      uniforms.uCameraYaw.value = yaw;

      // Position plane at distance 22 along camera's forward direction, centered at y = +0.2
      // Camera looks down -Z in local space, so plane goes at camera.position + forward * -22
      const distance = 22;
      const forward = new THREE.Vector3(0, 0, -1).applyEuler(new THREE.Euler(0, yaw, 0, "YXZ"));
      meshRef.current.position.set(
        camera.position.x + forward.x * distance,
        0.2, // Slightly above horizon center to match reference warm backlit glow
        camera.position.z + forward.z * distance
      );

      // Rotate plane to face camera (billboard on Y axis only)
      meshRef.current.rotation.set(0, yaw + Math.PI, 0);
    }
  });

  // Large backdrop plane geometry (64 x 40 units - covers full viewport at distance 22)
  const planeGeo = useMemo(() => new THREE.PlaneGeometry(64, 40), []);

  useEffect(() => {
    return () => {
      planeGeo.dispose();
    };
  }, [planeGeo]);

  return (
    <mesh
      ref={meshRef}
      geometry={planeGeo}
      // Render after cylinder tiles so they occlude the sun cleanly
      renderOrder={10}
    >
      <shaderMaterial
        uniforms={uniforms}
        transparent={true}
        depthTest={true}
        depthWrite={false}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uSunOpacity;
          uniform float uCameraYaw;
          varying vec2 vUv;

          // Simple hash for noise
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }

          // Smooth value noise
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f); // smoothstep

            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));

            return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
          }

          // Fractal Brownian Motion for organic ray modulation
          float fbm(vec2 p) {
            float value = 0.0;
            float amplitude = 0.5;
            for (int i = 0; i < 4; i++) {
              value += amplitude * noise(p);
              p *= 2.0;
              amplitude *= 0.5;
            }
            return value;
          }

          void main() {
            // Sun center in UV space (0.5, 0.52) - slightly above center for horizon glow
            vec2 center = vec2(0.5, 0.52);
            vec2 p = vUv - center;

            // Polar coordinates around sun center
            float r = length(p);
            float angle = atan(p.y, p.x);

            // Aspect correction for non-square plane
            float aspect = 64.0 / 40.0;
            p.x *= aspect;
            r = length(p); // Recalculate after aspect correction

            // =====================
            // SOLAR CORE (Multi-layered Physical Falloff)
            // =====================

            // Inner incandescent core - warm sunlit ivory #FFF4DC (soft, never blows out UI)
            float core = exp(-r * 14.0);
            vec3 coreColor = vec3(1.0, 0.957, 0.863); // #FFF4DC

            // Mid solar corona - rich golden amber #FF9B3D
            float corona = exp(-r * 4.5);
            vec3 coronaColor = vec3(1.0, 0.608, 0.239); // #FF9B3D

            // Outer atmospheric scatter - transitions to burnt terracotta #C94816
            float atmosphere = exp(-r * 1.45);
            vec3 atmosphereColor = vec3(0.788, 0.282, 0.086); // #C94816

            // Deep espresso-obsidian edge vignette #140704
            vec3 vignetteColor = vec3(0.078, 0.027, 0.016); // #140704
            float vignette = 1.0 - smoothstep(0.35, 0.7, r);

            // Composite solar core
            vec3 solarColor = mix(vignetteColor, atmosphereColor, atmosphere);
            solarColor = mix(solarColor, coronaColor, corona * 0.85);
            solarColor = mix(solarColor, coreColor, core * 0.6);

            // =====================
            // CREPUSCULAR SUN RAYS (Organic Radial Light Shafts)
            // =====================

            // 4 overlapping beam bands with different widths, speeds, and noise modulation
            float rays = 0.0;

            // Band 1: Wide primary shafts (slow counter-drift)
            float band1 = sin(angle * 8.0 - uTime * 0.035);
            band1 = smoothstep(0.88, 0.96, band1);
            band1 *= 1.0 + 0.35 * fbm(vec2(angle * 4.0 + uTime * 0.015, uTime * 0.008));

            // Band 2: Medium rays (opposite drift)
            float band2 = sin(angle * 12.0 + uTime * 0.02);
            band2 = smoothstep(0.9, 0.97, band2);
            band2 *= 1.0 + 0.25 * fbm(vec2(angle * 6.0 - uTime * 0.012, uTime * 0.006));

            // Band 3: Fine detailed rays (faster drift)
            float band3 = sin(angle * 20.0 + uTime * 0.05);
            band3 = smoothstep(0.92, 0.98, band3);
            band3 *= 1.0 + 0.2 * fbm(vec2(angle * 10.0 + uTime * 0.02, uTime * 0.01));

            // Band 4: Ultra-wide ambient glow shafts
            float band4 = sin(angle * 5.0 - uTime * 0.018);
            band4 = smoothstep(0.8, 0.92, band4);
            band4 *= 1.0 + 0.4 * fbm(vec2(angle * 2.5 + uTime * 0.008, uTime * 0.004));

            // Combine bands with different weights
            rays = band1 * 1.0 + band2 * 0.65 + band3 * 0.4 + band4 * 0.5;

            // Radial attenuation: rays emerge from core and dissolve smoothly
            float radialAtten = smoothstep(0.03, 0.16, r) * exp(-r * 1.65);
            rays *= radialAtten;

            // Subtle micro-shimmer along shafts (atmospheric dust warmth)
            float shimmer = fbm(vec2(angle * 30.0 + uTime * 0.08, r * 8.0 + uTime * 0.03)) * 0.15;
            rays += shimmer * radialAtten;

            // Ray color - warm golden amber transitioning to terracotta
            vec3 rayColor = mix(
              vec3(1.0, 0.65, 0.15),    // Bright golden amber at core
              vec3(0.85, 0.35, 0.08),   // Burnt terracotta at edges
              smoothstep(0.05, 0.25, r)
            );

            // =====================
            // COMPOSITE: Solar Core + Rays
            // =====================

            // Rays are additive (they're light shafts piercing haze)
            vec3 finalColor = solarColor + rays * rayColor * 0.75;

            // Apply sun opacity cross-fade
            finalColor *= uSunOpacity;

            // Alpha follows the same cross-fade (for depth blending)
            float alpha = uSunOpacity * smoothstep(0.02, 0.5, 1.0 - r);

            gl_FragColor = vec4(finalColor, alpha);
          }
        `}
      />
    </mesh>
  );
}

// Need to import useEffect
import { useEffect } from "react";