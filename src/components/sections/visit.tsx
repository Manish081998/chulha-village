"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Car, Clock, MapPin, Sparkles } from "lucide-react";
import { FadeUp } from "@/components/motion/fade-up";
import { siteConfig } from "@/lib/site-config";

const HOURS_ROWS = [
  { day: "Monday – Sunday", hours: `${siteConfig.hours.opens} – ${siteConfig.hours.closes}` },
];

export function Visit() {
  const hasEmbedSrc = !siteConfig.mapsEmbedSrc.startsWith("[");
  const gridRef = useRef<HTMLDivElement>(null);

  // Starts false so server and first client render match exactly — same
  // fix as GalleryThumbnail's reducedMotion state (see gallery.tsx):
  // branching a transform's output *range* directly on framer's
  // useReducedMotion() would compute a different SSR value than the
  // client's post-hydration value and mismatch.
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Subtle CSS-transform depth (no WebGL) between the two columns as the
  // section scrolls through view — the map drifts slightly slower than the
  // info column, reading as a faint parallax rather than full 3D.
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });
  const mapY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [24, -24]);
  const infoY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [-12, 12]);

  return (
    <section id="visit" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Visit Us
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Find your way to the gaon.
            </h2>
          </div>
        </FadeUp>

        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <FadeUp className="lg:col-span-3">
            <motion.div
              style={{ y: mapY }}
              className="overflow-hidden rounded-2xl border border-border shadow-warm-sm"
            >
              {hasEmbedSrc ? (
                <iframe
                  src={siteConfig.mapsEmbedSrc}
                  title="Chulha Village location on Google Maps"
                  className="h-[360px] w-full sm:h-[440px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-[360px] w-full flex-col items-center justify-center gap-3 bg-muted text-center sm:h-[440px]">
                  <MapPin className="size-8 text-muted-foreground" aria-hidden="true" />
                  <p className="max-w-xs text-sm text-muted-foreground">
                    Map embed pending — add the Google Maps embed URL to
                    show the live map here.
                  </p>
                  <a
                    href={siteConfig.mapsShareLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-primary underline underline-offset-4"
                  >
                    Open in Google Maps
                  </a>
                </div>
              )}
            </motion.div>
          </FadeUp>

          <FadeUp delay={0.08} className="lg:col-span-2">
            <motion.div style={{ y: infoY }} className="flex h-full flex-col gap-6">
              <div className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm-sm active:scale-[0.99]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-base font-semibold text-foreground">
                      Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {siteConfig.address.line1}, {siteConfig.address.line2}
                      <br />
                      {siteConfig.address.locality}, {siteConfig.address.region}{" "}
                      {siteConfig.address.postalCode}
                    </p>
                    <a
                      href={siteConfig.mapsShareLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm font-semibold text-primary underline underline-offset-4"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm-sm active:scale-[0.99]">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="w-full">
                    <p className="font-heading text-base font-semibold text-foreground">
                      Hours
                    </p>
                    <table className="mt-2 w-full text-sm text-muted-foreground">
                      <tbody>
                        {HOURS_ROWS.map((row) => (
                          <tr key={row.day}>
                            <th scope="row" className="py-0.5 text-left font-normal">
                              {row.day}
                            </th>
                            <td className="py-0.5 text-right">{row.hours}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm-sm active:scale-[0.99]">
                <div className="flex items-start gap-3">
                  <Car className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-base font-semibold text-foreground">
                      Parking
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {siteConfig.parkingNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-accent/40 bg-accent/10 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-warm-sm active:scale-[0.99]">
                <Sparkles className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-heading text-base font-semibold text-foreground">
                    Best time to visit
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {siteConfig.bestTimeToVisit} — golden hour, when the
                    lanterns come alive across the courtyard.
                  </p>
                </div>
              </div>
            </motion.div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
