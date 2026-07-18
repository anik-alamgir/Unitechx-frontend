import Hero from "@/components/sections/Hero";
import TrustedCompanies from "@/components/sections/TrustedCompanies";
import Stats from "@/components/sections/Stats";
import ServicesPreview from "@/components/sections/ServicesPreview";
import FeaturesPreview from "@/components/sections/FeaturesPreview";
import Testimonials from "@/components/sections/Testimonials";
import LatestProjects from "@/components/sections/LatestProjects";
import FAQ from "@/components/sections/FAQ";
import ContactCTA from "@/components/sections/ContactCTA";
import { FAQS } from "@/constants/data";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustedCompanies />
      <Stats />
      <ServicesPreview />
      <FeaturesPreview />
      <Testimonials />
      <LatestProjects />
      <FAQ items={FAQS} />
      <ContactCTA />
    </>
  );
}
