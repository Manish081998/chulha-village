"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { FadeUp } from "@/components/motion/fade-up";
import { siteConfig } from "@/lib/site-config";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function Reviews() {
  // Live Google Reviews aren't wired up yet — once a Google Place ID /
  // reviews widget is configured, swap the snapshot grid below for the
  // embedded widget. Until then this renders the last-checked ratings from
  // each platform's own profile (see reviewsSnapshot in site-config.ts).
  const isLiveConfigured = !siteConfig.googlePlaceId.startsWith("[");

  return (
    <section id="reviews" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Reviews
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              What guests say.
            </h2>
          </div>
        </FadeUp>

        {siteConfig.testimonials.length > 0 && (
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {siteConfig.testimonials.map((testimonial, index) => (
              <FadeUp
                key={testimonial.name}
                delay={Math.min(0.06 + index * 0.06, 0.3)}
                className="w-full max-w-md"
              >
                <motion.div
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-warm-sm"
                >
                  <Quote className="size-6 text-accent/60" aria-hidden="true" />
                  <p className="mt-3 text-sm leading-relaxed text-foreground">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/15 font-heading text-xs font-semibold text-primary">
                      {initials(testimonial.name)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.meta} · {testimonial.timeAgo}
                      </p>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          className="size-3.5 fill-accent text-accent"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        )}

        <FadeUp delay={0.08}>
          {isLiveConfigured ? (
            <div id="google-reviews-embed" className="mt-10" />
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {siteConfig.reviewsSnapshot.items.map((item, index) => {
                const isLinkable = !item.href.startsWith("[");

                const card = (
                  <motion.div
                    whileHover={isLinkable ? { y: -3 } : undefined}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full flex-col items-center gap-2 rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:border-primary/30 hover:shadow-warm-sm"
                  >
                    <p className="font-heading text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                      {item.platform}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <Star
                        className="size-5 fill-accent text-accent"
                        aria-hidden="true"
                      />
                      <span className="font-heading text-2xl font-semibold text-foreground">
                        {item.rating.toFixed(1)}
                      </span>
                      <span className="text-sm text-muted-foreground">/5</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {item.count.toLocaleString("en-IN")} reviews
                    </p>
                  </motion.div>
                );

                return (
                  <FadeUp key={item.platform} delay={Math.min(0.06 + index * 0.06, 0.3)}>
                    {isLinkable ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block h-full"
                      >
                        {card}
                      </a>
                    ) : (
                      card
                    )}
                  </FadeUp>
                );
              })}
            </div>
          )}
          {!isLiveConfigured && (
            <p className="mt-6 text-center text-xs text-muted-foreground">
              Snapshot as of {siteConfig.reviewsSnapshot.asOf} — not
              live-updated. Read the latest on each platform above.
            </p>
          )}
          <div className="mt-6 text-center">
            <a
              href={siteConfig.googleReviewsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-primary underline underline-offset-4"
            >
              Read all reviews on Google
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
