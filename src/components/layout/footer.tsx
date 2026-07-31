import { MapPin, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { InstagramIcon, FacebookIcon } from "@/components/icons/social-icons";
import { FadeUp } from "@/components/motion/fade-up";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <FadeUp>
          <p className="font-heading text-xl font-semibold text-primary">
            Chulha Village
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            A village-themed multi-cuisine family restaurant — mud walls,
            charpai seating, and a lantern-lit angan in the heart of Thane.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chulha Village on Instagram"
              className="flex size-9 items-center justify-center rounded-full border border-border text-foreground/80 transition-all duration-300 hover:scale-110 hover:border-accent hover:text-accent"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chulha Village on Facebook"
              className="flex size-9 items-center justify-center rounded-full border border-border text-foreground/80 transition-all duration-300 hover:scale-110 hover:border-accent hover:text-accent"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>
        </FadeUp>

        <FadeUp delay={0.06}>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
            Visit
          </p>
          <a
            href={siteConfig.mapsShareLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-start gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>
              {siteConfig.address.line1}, {siteConfig.address.line2}
              <br />
              {siteConfig.address.locality}, {siteConfig.address.region}{" "}
              {siteConfig.address.postalCode}
            </span>
          </a>
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="size-4 shrink-0" aria-hidden="true" />
            <span>
              {siteConfig.hours.days}, {siteConfig.hours.opens}–
              {siteConfig.hours.closes}
            </span>
          </div>
        </FadeUp>

        <FadeUp delay={0.12}>
          <p className="font-heading text-sm font-semibold uppercase tracking-wide text-foreground">
            Contact
          </p>
          <a
            href={siteConfig.phoneHref}
            className="mt-3 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <Phone className="size-4 shrink-0" aria-hidden="true" />
            {siteConfig.phone}
          </a>
          <p className="mt-2 text-sm text-muted-foreground">
            {siteConfig.email}
          </p>
        </FadeUp>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {new Date().getFullYear()} Chulha Village. All rights
            reserved.
          </p>
          <p>Rustic dining, gaon style.</p>
        </div>
      </div>
    </footer>
  );
}
