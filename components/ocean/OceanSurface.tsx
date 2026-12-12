"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface OceanSurfaceProps {
  reducedMotion?: boolean;
  isMobile?: boolean;
}

const vertexShader = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldPosition;

  void main() {
    vUv = uv;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);

    float wave1 = sin(modelPosition.x * 0.22 + uTime * 0.65) * 0.28;
    float wave2 = cos(modelPosition.z * 0.18 + uTime * 0.5) * 0.22;
    float wave3 = sin((modelPosition.x + modelPosition.z) * 0.45 - uTime * 0.9) * 0.09;

    float elevation = wave1 + wave2 + wave3;
    modelPosition.y += elevation;

    vElevation = elevation;
    vWorldPosition = modelPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * modelPosition;
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vWorldPosition;

  void main() {
    vec3 deepNavy = vec3(0.035, 0.094, 0.153);
    vec3 oceanBlue = vec3(0.090, 0.200, 0.290);
    vec3 goldTint = vec3(0.780, 0.651, 0.420);

    float crest = smoothstep(-0.35, 0.45, vElevation);
    vec3 baseColor = mix(deepNavy, oceanBlue, crest * 0.85);

    // Subtle distance fog fade into #091827
    float dist = length(vWorldPosition.xz);
    float fogFactor = smoothstep(22.0, 90.0, dist);

    // Subtle champagne gold horizon shimmer
    float shimmer = pow(max(0.0, crest), 4.0) * 0.18;
    vec3 finalColor = mix(baseColor + goldTint * shimmer, deepNavy, fogFactor);

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export function OceanSurface({
  reducedMotion = false,
  isMobile = false,
}: OceanSurfaceProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion || !materialRef.current) return;
    materialRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  const segments = isMobile ? 48 : 96;

  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -1.1, 0]}
      receiveShadow
    >
      <planeGeometry args={[180, 180, segments, segments]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
