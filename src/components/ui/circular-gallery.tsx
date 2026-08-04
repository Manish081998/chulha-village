"use client";

import React, { useState, useEffect, useRef, HTMLAttributes } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// Define the type for a single gallery item
export interface GalleryItem {
  common: string;
  binomial: string;
  photo: {
    url: string;
    text: string;
    pos?: string;
    by: string;
  };
}

// Define the props for the CircularGallery component
interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  /** Controls how far the items are from the center at full (desktop) size. */
  radius?: number;
  /** Controls the speed of auto-rotation when not scrolling. */
  autoRotateSpeed?: number;
}

// Base card footprint at the reference container width — scaled down on
// narrower containers so the ring doesn't overflow on mobile.
const BASE_CARD_WIDTH = 300;
const BASE_CARD_HEIGHT = 400;
const REFERENCE_CONTAINER_WIDTH = 1100;
const MIN_SCALE = 0.45;
// Degrees of rotation per pixel of wheel delta.
const WHEEL_SENSITIVITY = 0.15;
// Degrees of rotation per pixel of touch/mouse drag — touch gestures cover
// less distance than a wheel scroll, so this is tuned higher than
// WHEEL_SENSITIVITY to make a single swipe advance the ring meaningfully.
const DRAG_SENSITIVITY = 0.3;

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius = 600, autoRotateSpeed = 0.02, ...props }, ref) => {
    const [rotation, setRotation] = useState(0);
    const [isScrolling, setIsScrolling] = useState(false);
    const [scale, setScale] = useState(1);
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const animationFrameRef = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const isHoveringRef = useRef(false);
    const isDraggingRef = useRef(false);
    const lastPointerXRef = useRef(0);
    const [isDragging, setIsDragging] = useState(false);

    // Track container width so the ring radius and card size shrink
    // proportionally on narrow viewports instead of overflowing.
    useEffect(() => {
      const node = containerRef.current;
      if (!node) return;

      const updateScale = (width: number) => {
        const next = Math.min(1, Math.max(MIN_SCALE, width / REFERENCE_CONTAINER_WIDTH));
        setScale(next);
      };

      updateScale(node.offsetWidth);

      const observer = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (entry) updateScale(entry.contentRect.width);
      });
      observer.observe(node);
      return () => observer.disconnect();
    }, []);

    // Rotate in response to the mouse wheel / trackpad while the pointer is
    // over the gallery, instead of tracking whole-page scroll — the latter
    // barely moves the ring when this is just one section on a long page.
    // Listens on `window` rather than this element: Chromium's wheel-event
    // hit-testing doesn't reliably resolve to descendants of a `perspective`
    // + `transform-style: preserve-3d` box, so a listener placed inside that
    // subtree can silently never fire. Gating is done with a hover flag
    // (set via mouseenter/mouseleave) rather than a fresh getBoundingClientRect
    // read inside the handler — since default scroll isn't prevented, the
    // page can already be mid-scroll by the time the handler runs, which
    // makes a rect computed there stale.
    useEffect(() => {
      const handleWheel = (event: WheelEvent) => {
        if (!isHoveringRef.current) return;

        setIsScrolling(true);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }

        setRotation((prev) => prev + event.deltaY * WHEEL_SENSITIVITY);

        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 150);
      };

      window.addEventListener("wheel", handleWheel, { passive: true });
      return () => {
        window.removeEventListener("wheel", handleWheel);
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
      };
    }, []);

    // Effect for auto-rotation when not scrolling
    useEffect(() => {
      const autoRotate = () => {
        if (!isScrolling) {
          setRotation((prev) => prev + autoRotateSpeed);
        }
        animationFrameRef.current = requestAnimationFrame(autoRotate);
      };

      animationFrameRef.current = requestAnimationFrame(autoRotate);

      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }, [isScrolling, autoRotateSpeed]);

    const anglePerItem = 360 / items.length;
    const effectiveRadius = radius * scale;
    const cardWidth = BASE_CARD_WIDTH * scale;
    const cardHeight = BASE_CARD_HEIGHT * scale;

    // Pointer-drag rotation — the wheel listener above only ever fires for
    // mouse/trackpad scroll, so touchscreens had no way to advance the ring
    // beyond auto-rotate. This covers touch and mouse drag alike.
    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
      isDraggingRef.current = true;
      setIsDragging(true);
      setIsScrolling(true);
      lastPointerXRef.current = event.clientX;
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
      if (!isDraggingRef.current) return;
      const delta = event.clientX - lastPointerXRef.current;
      lastPointerXRef.current = event.clientX;
      setRotation((prev) => prev + delta * DRAG_SENSITIVITY);
    };

    const endDrag = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
      scrollTimeoutRef.current = setTimeout(() => setIsScrolling(false), 150);
    };

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        role="region"
        aria-label="Circular 3D Gallery. Swipe or drag to rotate."
        className={cn(
          "relative w-full h-full flex items-center justify-center select-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
          className,
        )}
        style={{ perspective: "2000px", touchAction: "pan-y" }}
        onMouseEnter={() => { isHoveringRef.current = true; }}
        onMouseLeave={() => { isHoveringRef.current = false; }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        {...props}
      >
        <div
          className="relative w-full h-full"
          style={{
            transform: `rotateY(${rotation}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {items.map((item, i) => {
            const itemAngle = i * anglePerItem;
            const totalRotation = rotation % 360;
            const relativeAngle = (itemAngle + totalRotation + 360) % 360;
            const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle);
            const opacity = Math.max(0.3, 1 - normalizedAngle / 180);

            return (
              <div
                key={item.photo.url}
                role="group"
                aria-label={item.common}
                className="absolute"
                style={{
                  width: cardWidth,
                  height: cardHeight,
                  transform: `rotateY(${itemAngle}deg) translateZ(${effectiveRadius}px)`,
                  left: "50%",
                  top: "50%",
                  marginLeft: -cardWidth / 2,
                  marginTop: -cardHeight / 2,
                  opacity,
                  transition: "opacity 0.3s linear",
                }}
              >
                <div className="relative w-full h-full rounded-lg shadow-2xl overflow-hidden group border border-border bg-card/70 dark:bg-card/30 backdrop-blur-lg">
                  <Image
                    src={item.photo.url}
                    alt={item.photo.text}
                    fill
                    sizes="(max-width: 640px) 60vw, 300px"
                    className="object-cover"
                    style={{ objectPosition: item.photo.pos || "center" }}
                  />
                  <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <h2 className="text-xl font-bold">{item.common}</h2>
                    <em className="text-sm italic opacity-80">{item.binomial}</em>
                    <p className="text-xs mt-2 opacity-70">Photo by: {item.photo.by}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);

CircularGallery.displayName = "CircularGallery";

export { CircularGallery };
