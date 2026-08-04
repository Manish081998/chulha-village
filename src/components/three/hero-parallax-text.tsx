"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Text drifts upward at 0.4x scroll speed while the hero's background
// (poster image / 3D canvas) holds still — a lightweight depth cue that
// needs no extra canvas.
const SCROLL_SPEED = 0.4;

export function HeroParallaxText({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) =>
    shouldReduceMotion ? 0 : value * -SCROLL_SPEED,
  );

  return (
    <motion.div
      style={{ y }}
      className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-40 sm:px-6 sm:pb-24 lg:px-8"
    >
      {children}
    </motion.div>
  );
}
