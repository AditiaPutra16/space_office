import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import CitiesSection from "@/features/cities/sections/CitiesSection";
import BenefitsSection from "@/components/BenefitsSection";
import FreshSpaceSection from "@/features/offices/sections/FreshSpaceSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <CitiesSection />
      <BenefitsSection />
      <FreshSpaceSection />
    </>
  );
}
