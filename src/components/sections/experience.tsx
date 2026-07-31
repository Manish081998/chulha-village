import {
  DoorOpen,
  Bed,
  Flame,
  Trees,
  Amphora,
  Camera,
} from "lucide-react";
import { FadeUp } from "@/components/motion/fade-up";
import { TiltCard } from "@/components/motion/tilt-card";

const AMBIENCE_ITEMS = [
  {
    icon: DoorOpen,
    title: "Village Entrance",
    caption:
      "Step through a rustic gaon-style gateway, thatch and wood framing the path in.",
  },
  {
    icon: Bed,
    title: "Charpai Seating",
    caption:
      "Traditional woven charpai and low wooden tables for a relaxed, homely sit-down.",
  },
  {
    icon: Flame,
    title: "Lantern Courtyard",
    caption:
      "An open angan strung with lanterns — glowing warm just as the sun goes down.",
  },
  {
    icon: Trees,
    title: "Garden",
    caption:
      "Greenery and open-air pathways that bring a breath of the countryside indoors.",
  },
  {
    icon: Amphora,
    title: "Earthen Decor",
    caption:
      "Clay pots, mud-textured walls and hand-finished details at every turn.",
  },
  {
    icon: Camera,
    title: "Photo Corners",
    caption:
      "Rustic nooks built for the family photo — no filter required.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              The Experience
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              A village, built for an evening out.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Every corner of Chulha Village is designed to feel like a
              gaon of its own — rustic textures, warm light, and spaces
              made for lingering together.
            </p>
          </div>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMBIENCE_ITEMS.map((item, index) => (
            <FadeUp key={item.title} delay={index * 0.06}>
              <TiltCard className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-warm-sm transition-shadow duration-300 hover:shadow-warm-lg">
                {/* Color wash that fades in on hover, sits under the content */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
                <div className="relative flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-accent/15 group-hover:text-accent">
                  <item.icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="relative mt-4 font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.caption}
                </p>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
