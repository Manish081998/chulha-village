import { MessageSquareText } from "lucide-react";
import { FadeUp } from "@/components/motion/fade-up";
import { siteConfig } from "@/lib/site-config";

export function Reviews() {
  // Live Google Reviews are not wired up yet — render an explicit empty
  // state instead of hardcoded ratings or testimonials. Once a Google
  // Place ID / reviews widget is configured, swap this block for the
  // embedded widget.
  const isConfigured = !siteConfig.googlePlaceId.startsWith("[");

  return (
    <section id="reviews" className="bg-background py-20 sm:py-28">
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

        <FadeUp delay={0.08}>
          {isConfigured ? (
            <div id="google-reviews-embed" className="mt-10" />
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
              <MessageSquareText
                className="size-8 animate-pulse text-muted-foreground"
                aria-hidden="true"
              />
              <p className="max-w-md text-sm text-muted-foreground">
                Live Google Reviews will appear here once connected. Read
                and leave reviews on our Google Business profile in the
                meantime.
              </p>
              <a
                href={siteConfig.mapsShareLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-primary underline underline-offset-4"
              >
                View us on Google Maps
              </a>
            </div>
          )}
        </FadeUp>
      </div>
    </section>
  );
}
