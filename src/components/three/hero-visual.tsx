"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const LanternScene = dynamic(() => import("./lantern-scene"), {
  ssr: false,
  loading: () => null,
});

interface HeroVisualProps {
  posterSrc: string;
  posterAlt: string;
}

// Skip WebGL entirely below this viewport width or on this many cores —
// the poster image below is the whole experience there, not a placeholder.
const MIN_VIEWPORT_WIDTH = 768;
const MIN_CORES = 4;

export function HeroVisual({ posterSrc, posterAlt }: HeroVisualProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [eligible, setEligible] = useState(false);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  // Eligibility: viewport width + device cores + reduced-motion preference.
  useEffect(() => {
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    setReducedMotion(reducedMotionQuery.matches);
    const onMotionChange = (event: MediaQueryListEvent) =>
      setReducedMotion(event.matches);
    reducedMotionQuery.addEventListener("change", onMotionChange);

    const checkEligible = () => {
      const isSmallViewport = window.innerWidth < MIN_VIEWPORT_WIDTH;
      const isLowEndDevice = (navigator.hardwareConcurrency ?? 8) <= MIN_CORES;
      setEligible(!isSmallViewport && !isLowEndDevice);
    };
    checkEligible();
    window.addEventListener("resize", checkEligible);

    return () => {
      reducedMotionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", checkEligible);
    };
  }, []);

  // Mount the canvas only while the hero is actually in view; unmount on exit.
  useEffect(() => {
    if (!eligible || !containerRef.current) return;
    const node = containerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eligible]);

  useEffect(() => {
    if (!inView) setSceneReady(false);
  }, [inView]);

  const showScene = eligible && inView;

  return (
    <div ref={containerRef} className="absolute inset-0">
      <Image
        src={posterSrc}
        alt={posterAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover transition-opacity duration-700 ${
          sceneReady ? "opacity-0" : "opacity-100"
        }`}
      />
      {showScene && (
        <div className="absolute inset-0">
          <LanternScene
            reducedMotion={reducedMotion}
            onReady={() => setSceneReady(true)}
          />
        </div>
      )}
    </div>
  );
}
