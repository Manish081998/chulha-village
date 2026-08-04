import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-border bg-background/95 shadow-warm-lg backdrop-blur-sm md:hidden">
      <a
        href={siteConfig.phoneHref}
        className="flex items-center justify-center gap-2 border-r border-border py-3.5 text-sm font-semibold text-foreground transition-transform duration-150 active:scale-95 active:bg-muted"
      >
        <Phone className="size-4 text-primary" aria-hidden="true" />
        Call
      </a>
      <a
        href={siteConfig.mapsShareLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 bg-accent py-3.5 text-sm font-semibold text-accent-foreground transition-transform duration-150 active:scale-95 active:bg-accent/85"
      >
        <MapPin className="size-4" aria-hidden="true" />
        Directions
      </a>
    </div>
  );
}
