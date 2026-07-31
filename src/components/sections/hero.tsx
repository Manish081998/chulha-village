import { FloatingFoodHero } from "@/components/ui/hero-section-7";

// Mobile gets smaller images pulled tight to the true corners, well clear of
// the centered text column; the three small "confetti" accents are hidden
// below `sm` entirely rather than repositioned — at a short mobile section
// height, any position in the vertical-center band collides with the
// centered title/description regardless of how far left/right it sits.
const heroImages = [

  {
    src: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop",
    alt: "Dum biryani topped with a roasted mutton shank, cashews and mint",
    className:
      "w-20 top-3 right-2 sm:w-32 sm:top-8 sm:right-6 md:w-40 md:top-10 md:right-8 animate-float rounded-2xl border border-border/40 shadow-warm-lg",
  },
  {
    src: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop",
    alt: "Wok-charred hakka noodles plated with fresh herbs",
    className:
      "w-20 bottom-3 right-2 sm:w-36 sm:bottom-6 sm:right-6 md:w-48 md:bottom-8 md:right-8 animate-float rounded-2xl border border-border/40 shadow-warm-lg",
  },
  {
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=400&auto=format&fit=crop",
    alt: "Crisp fried samosas served with mint and tamarind chutney",
    // Pinned close to the edge (12% inset) rather than a wide fraction like
    // left-1/3 — a fraction that scales with viewport still lands inside the
    // centered max-w-2xl text column at in-between (tablet) widths.
    className:
      "hidden lg:block lg:w-28 top-[16%] left-[10%] animate-float rounded-xl border border-border/40 shadow-warm",
  },
  {
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=400&auto=format&fit=crop",
    alt: "Paneer tikka sizzling on a cast-iron plate with peppers and onions",
    className:
      "hidden lg:block lg:w-28 top-[58%] right-[10%] animate-float rounded-xl border border-border/40 shadow-warm",
  },
  {
    src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=400&auto=format&fit=crop",
    alt: "Slow-cooked curry finished with fresh coriander in a kadhai",
    className:
      "hidden lg:block lg:w-28 bottom-[18%] left-[14%] animate-float rounded-xl border border-border/40 shadow-warm",
  },
];

export function Hero() {
  return (
    <div id="top">
      <FloatingFoodHero
        className="min-h-[85vh]"
        title="Straight from the chulha, onto your thali."
        description="Sizzling tandoor, slow-simmered curries and wok-charred noodles — a village-style spread of North Indian, Maharashtrian and Chinese favourites, plated fresh for every family gathering."
        images={heroImages}
      />
    </div>
  );
}
