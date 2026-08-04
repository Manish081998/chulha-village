"use client";

import { useState } from "react";
import { Download, Leaf, Drumstick, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VerticalTabs } from "@/components/ui/vertical-tabs";
import { ScrollCarousel } from "@/components/ui/scroll-carousel";
import { FadeUp } from "@/components/motion/fade-up";
import { menuCategories, chefsPicks } from "@/lib/menu-data";
import { siteConfig } from "@/lib/site-config";

// Caps the per-item stagger so long lists don't push the last card's
// entrance delay out several seconds.
const staggerDelay = (index: number) => Math.min(index * 0.05, 0.4);

export function Menu() {
  const [activeCategoryId, setActiveCategoryId] = useState(
    menuCategories[0].id
  );
  const activeCategory =
    menuCategories.find((category) => category.id === activeCategoryId) ??
    menuCategories[0];

  return (
    <section id="menu" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                Menu
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                A thali as wide as the gaon.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                North Indian, Maharashtrian, Chinese, biryanis and desserts —
                cooked the chulha way.
              </p>
            </div>
            <div className="flex w-fit flex-wrap gap-3">
              <Button
                render={
                  <a
                    href={siteConfig.menuOnlineHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                className="gap-2"
              >
                <ExternalLink
                  className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                  aria-hidden="true"
                />
                Order / View Menu Online
              </Button>
              <Button
                render={<a href={siteConfig.menuPdfHref} download />}
                nativeButton={false}
                variant="outline"
                className="gap-2 border-primary text-primary hover:bg-primary/10"
              >
                <Download
                  className="size-4 transition-transform duration-300 group-hover/button:translate-y-0.5"
                  aria-hidden="true"
                />
                Download PDF
              </Button>
            </div>
          </div>
        </FadeUp>

        {/* Chef's Picks strip */}
        <FadeUp delay={0.08}>
          <div className="mt-12">
            <h3 className="font-heading text-xl font-semibold text-foreground">
              Chef&apos;s Picks
            </h3>
            <ScrollCarousel className="mt-5">
              {chefsPicks.map((pick, index) => (
                <FadeUp
                  key={pick.name}
                  delay={staggerDelay(index)}
                  className="w-72 shrink-0 snap-start"
                >
                  <div className="h-full overflow-hidden rounded-2xl border border-border bg-card shadow-warm-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-warm-lg active:scale-[0.98]">
                    <div className="aspect-4/3 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={pick.image}
                        alt={pick.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-accent">
                        {pick.category}
                      </span>
                      <h4 className="mt-1.5 font-heading text-base font-semibold text-foreground">
                        {pick.name}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {pick.description}
                      </p>
                      <p className="mt-3 font-heading text-sm font-semibold text-primary">
                        {pick.price}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </ScrollCarousel>
          </div>
        </FadeUp>

        {/* Cuisine gallery + dish list */}
        <FadeUp delay={0.12}>
          <div className="mt-16">
            <VerticalTabs
              items={menuCategories.map((category) => ({
                id: category.id,
                title: category.label,
                description: category.description,
                image: category.image,
              }))}
              onActiveChange={setActiveCategoryId}
            />

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {activeCategory.items.map((item, index) => (
                <FadeUp key={`${activeCategory.id}-${item.name}`} delay={staggerDelay(index)}>
                  <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-warm-sm active:scale-[0.99]">
                    <div className="flex items-start gap-3">
                      {item.veg ? (
                        <Leaf
                          className="mt-0.5 size-4 shrink-0 text-emerald-400"
                          aria-label="Vegetarian"
                        />
                      ) : (
                        <Drumstick
                          className="mt-0.5 size-4 shrink-0 text-destructive"
                          aria-label="Non-vegetarian"
                        />
                      )}
                      <div>
                        <p className="font-heading text-base font-semibold text-foreground">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-heading text-sm font-semibold text-primary">
                      {item.price}
                    </span>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
