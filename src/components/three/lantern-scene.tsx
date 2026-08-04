"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { Lantern } from "./lantern";
import { CameraRig } from "./camera-rig";

interface LanternSceneProps {
  reducedMotion?: boolean;
  onReady?: () => void;
}

export default function LanternScene({
  reducedMotion = false,
  onReady,
}: LanternSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: "high-performance", alpha: true }}
      camera={{ position: [0, 0, 6], fov: 40 }}
      onCreated={() => onReady?.()}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.15} />
      <Suspense fallback={null}>
        <Lantern reducedMotion={reducedMotion} />
        <Environment preset="sunset" environmentIntensity={0.25} />
      </Suspense>
      <CameraRig reducedMotion={reducedMotion} />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.6} luminanceThreshold={0.7} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
