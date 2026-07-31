"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { DoubleSide, type Group } from "three";

// ---------------------------------------------------------------------------
// TODO: swap in the real model once /public/models/lantern.glb exists.
// See /public/models/README.md for export + Draco compression steps.
//
//   import { useGLTF } from "@react-three/drei";
//   useGLTF.setDecoderPath("/draco/");
//   export function Lantern({ reducedMotion }: LanternProps) {
//     const { scene } = useGLTF("/models/lantern.glb");
//     const groupRef = useRef<Group>(null);
//     useFrame((state, delta) => {
//       if (reducedMotion || !groupRef.current) return;
//       groupRef.current.rotation.y += 0.15 * delta;
//       groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.04;
//     });
//     return (
//       <group ref={groupRef}>
//         <primitive object={scene} />
//         <pointLight position={[0, 1, 0]} color="#FFB25C" intensity={6} distance={2.5} decay={2} />
//       </group>
//     );
//   }
//   useGLTF.preload("/models/lantern.glb");
//
// Until then, the lantern below is built from primitives only.
// ---------------------------------------------------------------------------

interface LanternProps {
  reducedMotion?: boolean;
}

export function Lantern({ reducedMotion = false }: LanternProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += 0.15 * delta;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.04;
  });

  return (
    <group ref={groupRef} position={[0, -0.3, 0]}>
      {/* Hanging rope */}
      <mesh position={[0, 1.9, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.7, 8]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.9} metalness={0} />
      </mesh>

      {/* Handle loop */}
      <mesh position={[0, 1.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.16, 0.025, 12, 32]} />
        <meshStandardMaterial color="#6b4423" roughness={0.35} metalness={0.7} />
      </mesh>

      {/* Roof cap */}
      <mesh position={[0, 1.25, 0]}>
        <coneGeometry args={[0.42, 0.4, 16]} />
        <meshStandardMaterial color="#6b4423" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Body */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.4, 0.42, 1.1, 20, 1, true]} />
        <meshStandardMaterial
          color="#b08d57"
          roughness={0.35}
          metalness={0.6}
          side={DoubleSide}
        />
      </mesh>

      {/* Base */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.44, 0.36, 0.16, 20]} />
        <meshStandardMaterial color="#6b4423" roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Flame */}
      <mesh position={[0, 0.7, 0]}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshStandardMaterial
          color="#ffd79a"
          emissive="#ffb25c"
          emissiveIntensity={2.4}
          roughness={1}
          metalness={0}
        />
      </mesh>

      {/* The light that actually casts warm falloff on the surrounding dark */}
      <pointLight
        position={[0, 0.7, 0]}
        color="#ffb25c"
        intensity={6}
        distance={2.5}
        decay={2}
      />
    </group>
  );
}
