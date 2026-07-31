import { Cake, Users, PartyPopper, MessageCircle } from "lucide-react";
import { FadeUp } from "@/components/motion/fade-up";
import { EmberField } from "@/components/motion/ember-field";
import { siteConfig } from "@/lib/site-config";

const OCCASIONS = [
  {
    icon: Cake,
    title: "Birthdays",
    description:
      "Lantern-lit tables, a cake corner, and a village setting your guests won't forget.",
    message:
      "Hi Chulha Village! I'd like to enquire about hosting a birthday celebration. Could you share availability and packages?",
  },
  {
    icon: Users,
    title: "Team Dinners",
    description:
      "Charpai seating and shared thalis — an easy, relaxed setting for office get-togethers.",
    message:
      "Hi Chulha Village! I'd like to enquire about booking for a team dinner. Could you share availability and group packages?",
  },
  {
    icon: PartyPopper,
    title: "Family Celebrations",
    description:
      "Anniversaries, reunions, and gaon-style get-togethers around the courtyard.",
    message:
      "Hi Chulha Village! I'd like to enquire about hosting a family celebration. Could you share availability and packages?",
  },
];

export function Occasions() {
  return (
    <section id="occasions" className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <EmberField />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Occasions
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Made for the moments that matter.
            </h2>
          </div>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OCCASIONS.map((occasion, index) => {
            const whatsappHref = `${siteConfig.whatsappHref}?text=${encodeURIComponent(
              occasion.message,
            )}`;
            return (
              <FadeUp key={occasion.title} delay={index * 0.08}>
                <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-warm-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-warm-lg active:scale-[0.99]">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-accent/15 group-hover:text-accent">
                    <occasion.icon className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-foreground">
                    {occasion.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {occasion.description}
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cta mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/85 active:scale-[0.98]"
                  >
                    <MessageCircle
                      className="size-4 transition-transform duration-300 group-hover/cta:rotate-12"
                      aria-hidden="true"
                    />
                    Enquire on WhatsApp
                  </a>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
