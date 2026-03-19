import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PerformanceEnginesSection from "@/components/PerformanceEnginesSection";
import { CalculatorDataProvider } from "@/components/PerformanceEnginesSection";
import LiveSolarWidget from "@/components/LiveSolarWidget";
import NasdaqRoadmap from "@/components/NasdaqRoadmap";
import EcosystemSection from "@/components/EcosystemSection";
import ThoughtLeadershipSection from "@/components/ThoughtLeadershipSection";
import FounderSection from "@/components/FounderSection";
import GlobalReachSection from "@/components/GlobalReachSection";
import ConnectFormSection from "@/components/ConnectFormSection";
import TheVault from "@/components/TheVault";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Suenos Group",
  description: "AI, infrastructure & capital markets platform — building the next generation of real-world enterprise across Hong Kong, London, and Dubai.",
  url: "https://corporatelab.io",
  sameAs: [],
  service: [
    { "@type": "Service", name: "AI & Infrastructure" },
    { "@type": "Service", name: "Building & Construction" },
    { "@type": "Service", name: "Capital Markets" },
  ],
};

const Index = () => {
  return (
    <CalculatorDataProvider>
      <div className="min-h-screen">
        <SEOHead
          title="Suenos Group | AI, Infrastructure & Capital Markets"
          description="Suenos Group connects AI infrastructure, building & construction, and capital markets into a unified platform for enterprise and investors worldwide."
          path="/"
          jsonLd={jsonLd}
        />
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <PerformanceEnginesSection />
        <LiveSolarWidget />
        <NasdaqRoadmap />
        <FounderSection />
        <EcosystemSection />
        <ThoughtLeadershipSection />
        <GlobalReachSection />
        <ConnectFormSection />
        <TheVault />
        <Footer />
      </div>
    </CalculatorDataProvider>
  );
};

export default Index;
