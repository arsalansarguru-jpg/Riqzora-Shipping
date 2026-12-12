"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

export interface GlobeHub {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  category: "priority" | "illustrative";
}

export const GLOBE_HUBS: GlobeHub[] = [
  {
    id: "dubai",
    name: "Dubai",
    country: "United Arab Emirates",
    lat: 25.2048,
    lng: 55.2708,
    category: "priority",
  },
  {
    id: "mumbai",
    name: "Mumbai",
    country: "India",
    lat: 19.076,
    lng: 72.8777,
    category: "priority",
  },
  {
    id: "mundra",
    name: "Mundra",
    country: "India",
    lat: 22.8395,
    lng: 69.7213,
    category: "priority",
  },
  {
    id: "singapore",
    name: "Singapore",
    country: "Singapore (Illustrative)",
    lat: 1.3521,
    lng: 103.8198,
    category: "illustrative",
  },
  {
    id: "rotterdam",
    name: "Rotterdam",
    country: "Netherlands (Illustrative)",
    lat: 51.9244,
    lng: 4.4777,
    category: "illustrative",
  },
  {
    id: "shanghai",
    name: "Shanghai",
    country: "China (Illustrative)",
    lat: 31.2304,
    lng: 121.4737,
    category: "illustrative",
  },
];

export function latLngToVector3(
  lat: number,
  lng: number,
  radius: number
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

interface DigitalGlobeProps {
  radius?: number;
  position?: [number, number, number];
  reducedMotion?: boolean;
  autoRotateSpeed?: number;
  onSelectHub?: (hub: GlobeHub) => void;
}

export function DigitalGlobe({
  radius = 2.6,
  position = [0, 0, 0],
  reducedMotion = false,
  autoRotateSpeed = 0.08,
  onSelectHub,
}: DigitalGlobeProps) {
  const globeGroupRef = useRef<THREE.Group>(null);

  // Generate procedural continental-style dot grid + wireframe rings
  const dotPositions = useMemo(() => {
    const pts: number[] = [];
    const count = 1400;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < count; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const r = radius * 1.004;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.cos(phi);
      const z = r * Math.sin(phi) * Math.sin(theta);
      pts.push(x, y, z);
    }
    return new Float32Array(pts);
  }, [radius]);

  // Great-circle illustrative arcs from Dubai to other hubs
  const arcs = useMemo(() => {
    const dubai = GLOBE_HUBS[0];
    const start = latLngToVector3(dubai.lat, dubai.lng, radius * 1.015);

    return GLOBE_HUBS.slice(1).map((hub) => {
      const end = latLngToVector3(hub.lat, hub.lng, radius * 1.015);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const dist = start.distanceTo(end);
      mid.normalize().multiplyScalar(radius + dist * 0.24);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const points = curve.getPoints(36).map((p) => [p.x, p.y, p.z] as [number, number, number]);

      return {
        id: hub.id,
        isPriority: hub.category === "priority",
        points,
      };
    });
  }, [radius]);

  useFrame((_, delta) => {
    if (reducedMotion || !globeGroupRef.current) return;
    globeGroupRef.current.rotation.y += Math.min(delta, 0.05) * autoRotateSpeed;
  });

  return (
    <group ref={globeGroupRef} position={position} rotation={[0.22, -1.1, 0]}>
      {/* Core midnight-navy globe sphere */}
      <mesh>
        <sphereGeometry args={[radius, 48, 48]} />
        <meshStandardMaterial
          color="#0b1d2e"
          roughness={0.65}
          metalness={0.35}
        />
      </mesh>

      {/* Subtle ocean-blue latitude/longitude wireframe */}
      <mesh>
        <sphereGeometry args={[radius * 1.002, 24, 18]} />
        <meshBasicMaterial
          color="#17334A"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Atmospheric rim halo */}
      <mesh>
        <sphereGeometry args={[radius * 1.05, 48, 48]} />
        <meshBasicMaterial
          color="#1f496b"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Surface coordinate points */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dotPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#8793A0"
          size={0.025}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>

      {/* Gold route arcs */}
      {arcs.map((arc) => (
        <Line
          key={arc.id}
          points={arc.points}
          color={arc.isPriority ? "#C7A66B" : "#8793A0"}
          lineWidth={arc.isPriority ? 1.8 : 1.0}
          transparent
          opacity={arc.isPriority ? 0.9 : 0.42}
        />
      ))}

      {/* Hub markers */}
      {GLOBE_HUBS.map((hub) => {
        const pos = latLngToVector3(hub.lat, hub.lng, radius * 1.02);
        const isPriority = hub.category === "priority";
        return (
          <mesh
            key={hub.id}
            position={[pos.x, pos.y, pos.z]}
            onClick={(e) => {
              if (onSelectHub) {
                e.stopPropagation();
                onSelectHub(hub);
              }
            }}
          >
            <sphereGeometry args={[isPriority ? 0.065 : 0.045, 12, 12]} />
            <meshBasicMaterial color={isPriority ? "#C7A66B" : "#F4F5F6"} />
          </mesh>
        );
      })}
    </group>
  );
}
