"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";

const BASE_POSITION = new Vector3(0, 0, 6);
const DAMPING = 0.05;

interface CameraRigProps {
  reducedMotion?: boolean;
}

export function CameraRig({ reducedMotion = false }: CameraRigProps) {
  const target = useRef(new Vector3());

  useFrame(({ camera, pointer }) => {
    if (reducedMotion) {
      camera.position.copy(BASE_POSITION);
      camera.lookAt(0, 0, 0);
      return;
    }

    target.current.set(
      BASE_POSITION.x + pointer.x * 0.6,
      BASE_POSITION.y + pointer.y * 0.35,
      BASE_POSITION.z,
    );
    camera.position.lerp(target.current, DAMPING);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
