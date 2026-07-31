import { Hero } from "@/components/sections/hero";
import { Experience } from "@/components/sections/experience";
import { Menu } from "@/components/sections/menu";
import { Gallery } from "@/components/sections/gallery";
import { Occasions } from "@/components/sections/occasions";
import { Visit } from "@/components/sections/visit";
import { Reviews } from "@/components/sections/reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Menu />
      <Gallery />
      <Occasions />
      <Visit />
      <Reviews />
    </>
  );
}
