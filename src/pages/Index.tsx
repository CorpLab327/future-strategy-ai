import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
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
  description: "AI-powered capital advisory for SMEs across Asia",
  url: "https://corporatelab.ai",
  sameAs: [],
  service: [
    { "@type": "Service", name: "Capital Advisory" },
    { "@type": "Service", name: "Payment & Cashflow Optimization" },
    { "@type": "Service", name: "AI Business Intelligence" },
  ],
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="CorporateLab | AI-Powered Capital Advisory for SMEs"
        description="Smarter Strategy. Faster Capital. Scalable Growth. AI-powered advisory combining capital expertise with business intelligence for SMEs across Asia."
        path="/"
        jsonLd={jsonLd}
      />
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
