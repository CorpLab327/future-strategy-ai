import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import DiagnosticCTA from "@/components/DiagnosticCTA";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import ThoughtLeadershipSection from "@/components/ThoughtLeadershipSection";
import ContactCTASection from "@/components/ContactCTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <DiagnosticCTA />
      <CaseStudiesSection />
      <ThoughtLeadershipSection />
      <ContactCTASection />
      <Footer />
    </div>
  );
};

export default Index;
