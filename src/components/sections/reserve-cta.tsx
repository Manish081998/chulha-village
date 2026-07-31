import { FooterCta } from "@/components/ui/ember-footer-cta";
import { siteConfig } from "@/lib/site-config";

export function ReserveCta() {
  return (
    <FooterCta
      eyebrow="save your spot"
      heading="Book a table by the chulha."
      sub="Share your email and we'll send you first pick of weekend slots, festive specials, and birthday-party dates before they fill up."
      placeholder="you@example.com"
      buttonLabel="Join the list"
      successMessage="You're on the list, we'll be in touch."
      brand={`${siteConfig.name}, Thane`}
      links={[
        { label: "Menu", href: siteConfig.menuPdfHref },
        { label: "Instagram", href: siteConfig.instagramUrl },
        { label: "Call us", href: siteConfig.phoneHref },
      ]}
      note="no spam, just dinner reminders"
    />
  );
}
