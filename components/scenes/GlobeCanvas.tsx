"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { DigitalGlobe, type GlobeHub } from "@/components/globe/DigitalGlobe";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface GlobeCanvasProps {
  onSelectHub?: (hub: GlobeHub) => void;
}

export function GlobeCanvas({ onSelectHub }: GlobeCanvasProps) {
  const { supportsWebGL, isMobile, dpr, ready } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();

  if (ready && !supportsWebGL) {
    return (
      <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-[#C7A66B]/20 bg-[#091827] p-8 text-center">
        <div
          className="absolute inset-0 rounded-2xl bg-cover bg-center opacity-25"
          style={{ backgroundImage: "url('/images/globe-network.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-md space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C7A66B]">
            Global Connectivity
          </p>
          <p className="text-sm text-[#F4F5F6]/85">
            Priority corridors connecting Dubai (UAE) and key Indian ports
            with international partner networks.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0.5, isMobile ? 7.2 : 6.2], fov: 42 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.6} color="#b7cbe0" />
        <directionalLight
          position={[8, 6, 8]}
          intensity={1.5}
          color="#f8e5c2"
        />
        <pointLight position={[-6, -4, -6]} intensity={0.9} color="#17334A" />

        <DigitalGlobe
          radius={isMobile ? 2.15 : 2.35}
          position={[0, 0, 0]}
          reducedMotion={reducedMotion}
          autoRotateSpeed={0.09}
          onSelectHub={onSelectHub}
        />

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={4.4}
          maxDistance={9.0}
          rotateSpeed={0.65}
          zoomSpeed={0.55}
        />
      </Canvas>
    </div>
  );
}
