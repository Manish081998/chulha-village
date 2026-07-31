"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#experience", label: "The Experience" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#occasions", label: "Occasions" },
  { href: "#visit", label: "Visit Us" },
  { href: "#reviews", label: "Reviews" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-colors duration-300",
        scrolled
          ? "border-border/70 bg-background/95 shadow-warm-sm backdrop-blur-sm"
          : "border-transparent bg-background/60 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#top" className="flex items-baseline gap-2">
          <span className="font-heading text-xl font-semibold tracking-tight text-primary sm:text-2xl">
            Chulha Village
          </span>
          <span className="hidden text-xs text-muted-foreground sm:inline">
            · gaon ka angan
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            render={<a href={siteConfig.phoneHref} aria-label={`Call ${siteConfig.name}`} />}
            nativeButton={false}
            className="hidden bg-accent text-accent-foreground hover:bg-accent/85 sm:inline-flex"
          >
            <Phone
              className="size-4 transition-transform duration-300 group-hover/button:rotate-12"
              aria-hidden="true"
            />
            {siteConfig.phone}
          </Button>

          <Sheet>
            <SheetTrigger
              render={<Button variant="outline" size="icon" aria-label="Open menu" className="lg:hidden" />}
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent side="right" className="bg-background">
              <SheetHeader>
                <SheetTitle className="font-heading text-primary">
                  Chulha Village
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4 pb-6">
                {NAV_LINKS.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <a
                        href={link.href}
                        className="rounded-md px-3 py-3 text-base font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-primary"
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
                <SheetClose
                  render={
                    <a
                      href={siteConfig.phoneHref}
                      className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-3 py-3 text-base font-semibold text-accent-foreground"
                    />
                  }
                >
                  <Phone className="size-4" aria-hidden="true" />
                  Call to Reserve
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
