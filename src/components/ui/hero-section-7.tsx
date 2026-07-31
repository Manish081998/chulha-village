"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FadeUp } from "@/components/motion/fade-up";
import { Spotlight } from "@/components/motion/spotlight";

interface FloatingImageProps {
  src: string;
  alt: string;
  className: string;
}

export interface FloatingFoodHeroProps {
  title: string;
  description: string;
  images: FloatingImageProps[];
  className?: string;
}

/**
 * A decorative SVG component for the background swirl lines.
 */
const Swirls = () => (
  <>
    <svg
      className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 text-accent/10"
      width="600"
      height="600"
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M515.266 181.33C377.943 51.564 128.537 136.256 50.8123 293.565C-26.9127 450.874 125.728 600 125.728 600"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
    <svg
      className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 text-accent/10"
      width="700"
      height="700"
      viewBox="0 0 700 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M26.8838 528.274C193.934 689.816 480.051 637.218 594.397 451.983C708.742 266.748 543.953 2.22235 543.953 2.22235"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  </>
);

/**
 * A responsive and animated hero section component.
 */
export function FloatingFoodHero({
  title,
  description,
  images,
  className,
}: FloatingFoodHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full min-h-[60vh] lg:min-h-[80vh] flex items-center justify-center overflow-hidden bg-background py-20 md:py-32",
        className,
      )}
    >
      <div className="absolute inset-0 z-0">
        <Swirls />
      </div>

      <Spotlight className="absolute inset-0 z-[5]" />

      {/* Render floating images. The outer motion.div only ever animates
          opacity/scale (its entrance), so it never touches `transform` —
          the inner <img>'s CSS `animate-float` keyframe (translateY) stays
          conflict-free on its own element. */}
      <div className="absolute inset-0 z-10">
        {images.map((image, index) => (
          <motion.div
            key={index}
            className={cn("absolute", image.className)}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.2 + index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <img
              src={image.src}
              alt={image.alt}
              className="animate-float block h-auto w-full object-contain"
              style={{ animationDelay: `${index * 300}ms` }}
            />
          </motion.div>
        ))}
      </div>

      {/* Text Content */}
      <div className="relative z-20 container mx-auto px-4 text-center max-w-2xl">
        <FadeUp>
          <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
            {title}
          </h1>
        </FadeUp>
        <FadeUp delay={0.12}>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {description}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}
