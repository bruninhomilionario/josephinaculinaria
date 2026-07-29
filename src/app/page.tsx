import Hero from "@/components/sections/Hero";
import BrandEssence from "@/components/sections/BrandEssence";
import Gastronomy from "@/components/sections/Gastronomy";
import ImmersiveExperience from "@/components/sections/ImmersiveExperience";
import WeeklyExperiences from "@/components/sections/WeeklyExperiences";
import FeaturedExperience from "@/components/sections/FeaturedExperience";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import ReservationCTA from "@/components/sections/ReservationCTA";
import Location from "@/components/sections/Location";
import InstagramGrid from "@/components/sections/InstagramGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandEssence />
      <Gastronomy />
      <ImmersiveExperience />
      <WeeklyExperiences />
      <FeaturedExperience />
      <Gallery />
      <Testimonials />
      <ReservationCTA />
      <Location />
      <InstagramGrid />
    </>
  );
}
