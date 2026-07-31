"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const DEFAULT_MAX_TILT_DEG = 6;
const DEFAULT_HOVER_SCALE = 1.02;

export function TiltCard({
  children,
  className,
  maxTilt = DEFAULT_MAX_TILT_DEG,
  hoverScale = DEFAULT_HOVER_SCALE,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  hoverScale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Starts false so server and first client render match exactly; only
  // devices with a fine pointer (mouse/trackpad) get the tilt enabled after
  // mount — touch devices report `hover: none` and keep the static card.
  const [tiltEnabled, setTiltEnabled] = useState(false);

  useEffect(() => {
    setTiltEnabled(
      window.matchMedia("(hover: hover) and (pointer: fine)").matches,
    );
  }, []);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 300, damping: 25 };
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    springConfig,
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    springConfig,
  );

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!tiltEnabled) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        tiltEnabled
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              transformPerspective: 800,
            }
          : undefined
      }
      whileHover={tiltEnabled ? { scale: hoverScale } : undefined}
      whileTap={tiltEnabled ? { scale: hoverScale - 0.03 } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}
