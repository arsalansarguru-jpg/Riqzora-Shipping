"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { OceanSurface } from "@/components/ocean/OceanSurface";
import { ContainerVessel } from "@/components/vessel/ContainerVessel";
import { DigitalGlobe } from "@/components/globe/DigitalGlobe";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

function CameraRig({
  reducedMotion,
  scrollProgress,
}: {
  reducedMotion: boolean;
  scrollProgress: number;
}) {
  const target = useRef(new THREE.Vector3(0, 0.6, 0));

  useFrame((state) => {
    if (reducedMotion) return;
    const pointerX = state.pointer.x * 0.45;
    const pointerY = state.pointer.y * 0.25;

    const desiredX = pointerX + scrollProgress * 1.8;
    const desiredY = 2.0 + pointerY + scrollProgress * 0.9;
    const desiredZ = 8.8 - scrollProgress * 1.5;

    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      desiredX,
      0.04
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      desiredY,
      0.04
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      desiredZ,
      0.04
    );
    state.camera.lookAt(target.current);
  });

  return null;
}

export function HeroCanvas() {
  const { supportsWebGL, isMobile, dpr, ready } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const scrollProgress = useScrollProgress();

  // Static fallback when WebGL is unavailable
  if (ready && !supportsWebGL) {
    return (
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-fallback.jpg')" }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#091827]/95 via-[#091827]/75 to-[#091827]/35" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={dpr}
        shadows={!isMobile}
        camera={{ position: [0, 2.0, 8.8], fov: isMobile ? 52 : 42, near: 0.1, far: 120 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#091827"]} />
        <fog attach="fog" args={["#091827", 14, 58]} />

        {/* Cinematic maritime lighting */}
        <ambientLight intensity={0.45} color="#b7cbe0" />
        <directionalLight
          position={[12, 10, 6]}
          intensity={1.65}
          color="#f8e5c2"
          castShadow={!isMobile}
        />
        <directionalLight
          position={[-10, 4, -8]}
          intensity={0.65}
          color="#2c638c"
        />
        <pointLight position={[3.8, 2.8, -6]} intensity={2.2} color="#C7A66B" />

        {/* Luminous 3D Earth Globe integrated behind the vessel */}
        <DigitalGlobe
          radius={isMobile ? 2.4 : 3.2}
          position={isMobile ? [1.2, 1.8, -7.2] : [2.9, 1.8, -6.5]}
          reducedMotion={reducedMotion}
          autoRotateSpeed={0.055}
        />

        {/* Cargo Container Vessel */}
        <ContainerVessel
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
        />

        {/* Dynamic Ocean Surface */}
        <OceanSurface reducedMotion={reducedMotion} isMobile={isMobile} />

        {/* Controlled atmospheric particles */}
        {!reducedMotion && (
          <Sparkles
            count={isMobile ? 24 : 55}
            scale={[18, 6, 12]}
            size={1.4}
            speed={0.2}
            opacity={0.35}
            color="#C7A66B"
          />
        )}

        <CameraRig
          reducedMotion={reducedMotion}
          scrollProgress={scrollProgress}
        />
      </Canvas>

      {/* Atmospheric vignette for crisp text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#091827]/90 via-[#091827]/50 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#091827] to-transparent" />
    </div>
  );
}
