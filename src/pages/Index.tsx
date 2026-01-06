import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
// import DoctorsSection from "@/components/DoctorsSection";
import FacilitiesSection from "@/components/FacilitiesSection";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
// import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroCarousel />
      <AboutSection />
      <ServicesSection />
      {/* <DoctorsSection /> */}
      <FacilitiesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <ContactSection />
      {/* <MapSection /> */}
      <Footer />
    </main>
  );
};

export default Index;
