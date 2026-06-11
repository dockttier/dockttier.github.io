"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { Mesh, Group } from "three";
import { usePrefersReducedMotion } from "@/lib/hooks";

interface CubeConfig {
  position: [number, number, number];
  scale: number;
  speed: number;
  color: string;
}

function ContainerCube({ position, scale, speed, color }: CubeConfig) {
  const ref = useRef<Mesh>(null);

  useFrame((state) => {
    const mesh = ref.current;
    if (!mesh) return;
    const t = state.clock.getElapsedTime();
    mesh.rotation.x = t * speed * 0.4;
    mesh.rotation.y = t * speed * 0.6;
    mesh.position.y = position[1] + Math.sin(t * speed + position[0]) * 0.35;
  });

  return (
    <mesh ref={ref} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.16}
        roughness={0.35}
        metalness={0.6}
      />
      <mesh scale={1.02}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.45} />
      </mesh>
    </mesh>
  );
}

function Scene() {
  const group = useRef<Group>(null);

  const cubes = useMemo<CubeConfig[]>(
    () => [
      { position: [-3.2, 1.1, -2], scale: 0.9, speed: 0.5, color: "#009cff" },
      { position: [2.8, -0.6, -1], scale: 1.2, speed: 0.35, color: "#2d4f7a" },
      { position: [3.6, 1.8, -3], scale: 0.7, speed: 0.6, color: "#009cff" },
      { position: [-2.4, -1.6, -2.5], scale: 0.8, speed: 0.45, color: "#ff5fa2" },
      { position: [0.5, 2.2, -4], scale: 1.0, speed: 0.3, color: "#009cff" },
    ],
    []
  );

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y =
        Math.sin(state.clock.getElapsedTime() * 0.1) * 0.15;
    }
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} />
      <pointLight position={[-5, -3, 2]} intensity={0.8} color="#009cff" />
      {cubes.map((cube, i) => (
        <ContainerCube key={i} {...cube} />
      ))}
    </group>
  );
}

export function FloatingContainers() {
  const reduced = usePrefersReducedMotion();

  if (reduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 opacity-70"
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
