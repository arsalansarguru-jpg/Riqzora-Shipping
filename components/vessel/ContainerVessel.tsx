"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface ContainerVesselProps {
  reducedMotion?: boolean;
  scrollProgress?: number;
}

const CONTAINER_PALETTE = [
  "#17334A", // Ocean Blue
  "#1E4563", // Maritime Steel
  "#C7A66B", // Champagne Gold accent
  "#384E63", // Slate Navy
  "#8C3B2B", // Muted Terracotta
  "#274B5E", // Deep Teal
];

export function ContainerVessel({
  reducedMotion = false,
  scrollProgress = 0,
}: ContainerVesselProps) {
  const vesselRef = useRef<THREE.Group>(null);
  const containersRef = useRef<THREE.InstancedMesh>(null);

  // Build container grid coordinates (rows x cols x tiers)
  const containerInstances = useMemo(() => {
    const items: { pos: [number, number, number]; color: THREE.Color }[] = [];
    const bays = 7;
    const rows = 4;
    const maxTiers = 3;

    for (let b = 0; b < bays; b++) {
      for (let r = 0; r < rows; r++) {
        // Taper bow stack slightly
        const tiers = b === bays - 1 ? 2 : maxTiers;
        for (let t = 0; t < tiers; t++) {
          const x = -2.8 + b * 0.92;
          const z = -0.68 + r * 0.45;
          const y = 0.78 + t * 0.34;
          const colorHex =
            CONTAINER_PALETTE[(b * 3 + r + t * 2) % CONTAINER_PALETTE.length];
          items.push({
            pos: [x, y, z],
            color: new THREE.Color(colorHex),
          });
        }
      }
    }
    return items;
  }, []);

  useEffect(() => {
    const mesh = containersRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();

    containerInstances.forEach((item, idx) => {
      dummy.position.set(item.pos[0], item.pos[1], item.pos[2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      mesh.setColorAt(idx, item.color);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [containerInstances]);

  useFrame((state) => {
    if (!vesselRef.current) return;
    const t = reducedMotion ? 0 : state.clock.getElapsedTime();

    // Subtle maritime heave & pitch
    vesselRef.current.position.y = -0.18 + Math.sin(t * 0.85) * 0.08;
    vesselRef.current.rotation.z = Math.sin(t * 0.65) * 0.015;
    vesselRef.current.rotation.x = Math.cos(t * 0.55) * 0.012;

    // Gentle forward scroll progression
    vesselRef.current.position.x = -0.8 + scrollProgress * 2.2;
  });

  return (
    <group
      ref={vesselRef}
      position={[-0.8, -0.18, 0.8]}
      rotation={[0, -0.28, 0]}
    >
      {/* Lower red-ochre anti-fouling hull */}
      <mesh position={[0, -0.35, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.4, 0.5, 2.05]} />
        <meshStandardMaterial color="#5c231c" roughness={0.65} metalness={0.2} />
      </mesh>

      {/* Main midnight-navy hull */}
      <mesh position={[0.1, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[9.7, 0.72, 2.15]} />
        <meshStandardMaterial color="#0d2236" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Tapered Bow (Forecastle) */}
      <mesh
        position={[5.35, 0.16, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1.55, 0.72, 1.55]} />
        <meshStandardMaterial color="#0d2236" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Champagne Gold Hull Waterline Stripe */}
      <mesh position={[0.2, 0.44, 0]}>
        <boxGeometry args={[9.75, 0.07, 2.18]} />
        <meshStandardMaterial
          color="#C7A66B"
          roughness={0.28}
          metalness={0.85}
        />
      </mesh>

      {/* Main Deck Plate */}
      <mesh position={[0.1, 0.58, 0]} receiveShadow>
        <boxGeometry args={[9.4, 0.08, 2.08]} />
        <meshStandardMaterial color="#17334A" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* Aft Bridge Superstructure */}
      <group position={[-3.95, 1.25, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.25, 1.35, 1.85]} />
          <meshStandardMaterial
            color="#F4F5F6"
            roughness={0.35}
            metalness={0.15}
          />
        </mesh>
        {/* Bridge Wing */}
        <mesh position={[0.1, 0.55, 0]} castShadow>
          <boxGeometry args={[0.95, 0.25, 2.35]} />
          <meshStandardMaterial
            color="#F4F5F6"
            roughness={0.3}
            metalness={0.2}
          />
        </mesh>
        {/* Bridge Dark Glass */}
        <mesh position={[0.59, 0.55, 0]}>
          <boxGeometry args={[0.04, 0.16, 2.1]} />
          <meshStandardMaterial
            color="#091827"
            roughness={0.1}
            metalness={0.9}
          />
        </mesh>
        {/* Funnel */}
        <mesh position={[-0.35, 0.95, 0]} castShadow>
          <boxGeometry args={[0.55, 0.75, 0.7]} />
          <meshStandardMaterial
            color="#0d2236"
            roughness={0.4}
            metalness={0.4}
          />
        </mesh>
        {/* Funnel Gold Band */}
        <mesh position={[-0.35, 1.12, 0]}>
          <boxGeometry args={[0.57, 0.12, 0.72]} />
          <meshStandardMaterial
            color="#C7A66B"
            roughness={0.25}
            metalness={0.85}
          />
        </mesh>
        {/* Radar Mast */}
        <mesh position={[0.05, 1.05, 0]}>
          <cylinderGeometry args={[0.03, 0.05, 0.9, 8]} />
          <meshStandardMaterial color="#C7A66B" metalness={0.8} roughness={0.2} />
        </mesh>
      </group>

      {/* Instanced Shipping Containers */}
      <instancedMesh
        ref={containersRef}
        args={[undefined, undefined, containerInstances.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.84, 0.31, 0.4]} />
        <meshStandardMaterial roughness={0.45} metalness={0.35} />
      </instancedMesh>
    </group>
  );
}
