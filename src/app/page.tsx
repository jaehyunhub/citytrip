import HeroSection from "@/components/sections/hero-section";
import StatsBar from "@/components/sections/stats-bar";
import PopularCities from "@/components/sections/popular-cities";
import ContinentBrowse from "@/components/sections/continent-browse";
import UserReviews from "@/components/sections/user-reviews";
import Newsletter from "@/components/sections/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <PopularCities />
      <ContinentBrowse />
      <UserReviews />
      <Newsletter />
    </>
  );
}
