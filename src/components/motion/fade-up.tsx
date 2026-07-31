"use client";

import { motion, useReducedMotion, type Transition } from "framer-motion";
import type { ReactNode } from "react";

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li";
  direction?: "up" | "left";
}

const INITIAL_OFFSET = {
  up: { opacity: 0, y: 16 },
  left: { opacity: 0, x: 24 },
} as const;

const ANIMATE_OFFSET = {
  up: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
} as const;

export function FadeUp({
  children,
  delay = 0,
  className,
  as = "div",
  direction = "up",
}: FadeUpProps) {
  const shouldReduceMotion = useReducedMotion();

  const transition: Transition = {
    duration: shouldReduceMotion ? 0 : 0.4,
    delay: shouldReduceMotion ? 0 : delay,
    ease: [0.22, 1, 0.36, 1],
  };

  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      // `initial` stays constant regardless of shouldReduceMotion — that
      // flag is null during SSR and resolves on the client a tick after
      // hydration, so branching the initial style on it causes a
      // server/client markup mismatch. Only the transition timing (which
      // never appears in the SSR HTML) reads shouldReduceMotion.
      initial={INITIAL_OFFSET[direction]}
      whileInView={ANIMATE_OFFSET[direction]}
      viewport={{ once: true, margin: "-80px" }}
      transition={transition}
    >
      {children}
    </Component>
  );
}
