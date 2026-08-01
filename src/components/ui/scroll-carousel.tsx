import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ScrollCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

// Horizontally-scrolling strip with hover-revealed arrow buttons.
// Native scroll + snap drives the motion; the buttons are a convenience
// for pointer users and hide themselves on touch devices via sm:flex.
const ScrollCarousel = React.forwardRef<HTMLDivElement, ScrollCarouselProps>(
  ({ children, className, ...props }, ref) => {
    const scrollContainerRef = React.useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
      const container = scrollContainerRef.current;
      if (!container) return;
      const scrollAmount = container.clientWidth * 0.8;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    };

    return (
      <div ref={ref} className={cn("group/carousel relative w-full", className)} {...props}>
        <button
          type="button"
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground opacity-0 shadow-warm-sm backdrop-blur-sm transition-opacity duration-300 hover:bg-card group-hover/carousel:opacity-100 sm:flex"
          aria-label="Scroll left"
        >
          <ChevronLeft className="size-5" />
        </button>

        <div
          ref={scrollContainerRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>

        <button
          type="button"
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 z-10 hidden size-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card/90 text-foreground opacity-0 shadow-warm-sm backdrop-blur-sm transition-opacity duration-300 hover:bg-card group-hover/carousel:opacity-100 sm:flex"
          aria-label="Scroll right"
        >
          <ChevronRight className="size-5" />
        </button>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-surface to-transparent sm:hidden"
        />
      </div>
    );
  }
);
ScrollCarousel.displayName = "ScrollCarousel";

export { ScrollCarousel };
