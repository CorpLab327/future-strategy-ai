import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AIToolSection from "@/components/AIToolSection";
import StartupIntelligenceSection from "@/components/StartupIntelligenceSection";
import EcosystemSection from "@/components/EcosystemSection";
import ThoughtLeadershipSection from "@/components/ThoughtLeadershipSection";
import VenturesSection from "@/components/VenturesSection";
import FounderSection from "@/components/FounderSection";
import GlobalReachSection from "@/components/GlobalReachSection";
import ContactCTASection from "@/components/ContactCTASection";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CorporateLab",
  description: "AI-powered platform connecting technology, capital, and infrastructure for founders and enterprises globally",
  url: "https://corporatelab.ai",
  sameAs: [],
  service: [
    { "@type": "Service", name: "AI Innovation" },
    { "@type": "Service", name: "Capital Intelligence" },
    { "@type": "Service", name: "Infrastructure Development" },
  ],
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="CorporateLab | AI Platform for Technology, Capital & Infrastructure"
        description="CorporateLab connects AI innovation, capital intelligence, and infrastructure development into a unified platform for founders and enterprises worldwide."
        path="/"
        jsonLd={jsonLd}
      />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AIToolSection />
      <StartupIntelligenceSection />
      <EcosystemSection />
      <ThoughtLeadershipSection />
      <VenturesSection />
      <FounderSection />
      <GlobalReachSection />
      <ContactCTASection />
      <Footer />
    </div>
  );
};

export default Index;
