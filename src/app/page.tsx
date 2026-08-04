import { ScrollExpandMedia } from "@/components/ui/scroll-expansion-hero";
import { Experience } from "@/components/sections/experience";
import { Menu } from "@/components/sections/menu";
import { Gallery } from "@/components/sections/gallery";
import { Occasions } from "@/components/sections/occasions";
import { Visit } from "@/components/sections/visit";
import { ReservationPlatforms } from "@/components/sections/reservation-platforms";
import { Reviews } from "@/components/sections/reviews";
import { ReserveCta } from "@/components/sections/reserve-cta";

export default function Home() {
  return (
    <div id="top">
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1280&auto=format&fit=crop"
        bgImageSrc="https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=1920&auto=format&fit=crop"
        title="Straight from the chulha, onto your thali."
        date="Chulha Village, Thane"
        scrollToExpand="Scroll to enter the village"
      >
        <Experience />
        <Menu />
        <Gallery />
        <Occasions />
        <Visit />
        <ReservationPlatforms />
        <Reviews />
        <ReserveCta />
      </ScrollExpandMedia>
    </div>
  );
}
