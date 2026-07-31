"use client";

import { FadeUp } from "@/components/motion/fade-up";
import { CircularGallery } from "@/components/ui/circular-gallery";
import { galleryItems } from "@/lib/gallery-data";

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Gallery
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              A peek into the gaon.
            </h2>
            <p className="mt-2 text-xs text-muted-foreground sm:hidden">
              Swipe to look around
            </p>
          </div>
        </FadeUp>
      </div>

      <FadeUp delay={0.08}>
        <div className="relative mt-10 h-[70vh] min-h-[460px] w-full overflow-hidden">
          <CircularGallery items={galleryItems} radius={600} />
        </div>
      </FadeUp>
    </section>
  );
}
