import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import ServicesSection from "@/components/ServicesSection";
import AIToolSection from "@/components/AIToolSection";
import DiagnosticCTA from "@/components/DiagnosticCTA";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import ThoughtLeadershipSection from "@/components/ThoughtLeadershipSection";
import ContactCTASection from "@/components/ContactCTASection";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "CorporateLab",
  description: "AI-powered capital intelligence platform for founders and SMEs across Asia",
  url: "https://corporatelab.ai",
  sameAs: [],
  service: [
    { "@type": "Service", name: "AI Business Diagnostic" },
    { "@type": "Service", name: "Capital Intelligence" },
    { "@type": "Service", name: "Strategic Advisory" },
  ],
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="CorporateLab | AI Intelligence for Capital & Business Strategy"
        description="CorporateLab helps founders and SMEs analyze growth opportunities, optimize capital structures, and prepare for investors using AI-powered diagnostics."
        path="/"
        jsonLd={jsonLd}
      />
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <ServicesSection />
      <AIToolSection />
      <ThoughtLeadershipSection />
      <ContactCTASection />
      <Footer />
    </div>
  );
};

export default Index;
