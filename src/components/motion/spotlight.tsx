"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface SpotlightProps {
  className?: string;
  size?: number;
  color?: string;
}

// A pointer-tracked radial glow layer. Same gating pattern as TiltCard:
// starts disabled so SSR/first-paint match, only enables on devices with a
// fine pointer, and never moves under prefers-reduced-motion.
export function Spotlight({
  className,
  size = 480,
  color = "rgba(217, 140, 43, 0.16)",
}: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointerFine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setEnabled(pointerFine && !reduced);
  }, []);

  const springConfig = { stiffness: 120, damping: 20 };
  const x = useSpring(useMotionValue(0), springConfig);
  const y = useSpring(useMotionValue(0), springConfig);
  const opacity = useMotionValue(0);

  // Listens on `window` (not this element) and filters by its own bounding
  // rect: the glow sits behind sibling content with `pointer-events-none`,
  // so a listener on this div itself would never fire once other elements
  // are stacked on top of it — pointer events go to the topmost element,
  // not the lowest z-index one, regardless of what's "behind" it visually.
  useEffect(() => {
    if (!enabled) return;
    function handleMove(event: PointerEvent) {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const withinBounds =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      opacity.set(withinBounds ? 1 : 0);
      if (withinBounds) {
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
      }
    }
    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, [enabled, opacity, x, y]);

  const background = useMotionTemplate`radial-gradient(${size}px circle at ${x}px ${y}px, ${color}, transparent 70%)`;

  if (!enabled) return null;

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={className}
      style={{ background, opacity, pointerEvents: "none" }}
    />
  );
}
