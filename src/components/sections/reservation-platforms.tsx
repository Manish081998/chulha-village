"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CalendarCheck } from "lucide-react";
import { FadeUp } from "@/components/motion/fade-up";
import { siteConfig } from "@/lib/site-config";

export function ReservationPlatforms() {
  return (
    <section id="reserve-via" className="py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-card px-6 py-10 sm:px-10">
          <FadeUp>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <CalendarCheck className="size-5 text-primary" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                    Book a table
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-semibold text-foreground sm:text-2xl">
                    Or reserve through your favourite app.
                  </h3>
                </div>
              </div>
            </div>
          </FadeUp>

          <div className="mt-8 flex flex-wrap gap-3">
            {siteConfig.reservationPlatforms.map((platform, index) => (
              <FadeUp key={platform.name} delay={Math.min(0.06 + index * 0.06, 0.3)}>
                <motion.a
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="group/platform flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  {platform.name}
                  <ArrowUpRight
                    className="size-3.5 shrink-0 text-muted-foreground transition-all duration-300 group-hover/platform:translate-x-0.5 group-hover/platform:-translate-y-0.5 group-hover/platform:text-primary"
                    aria-hidden="true"
                  />
                </motion.a>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
