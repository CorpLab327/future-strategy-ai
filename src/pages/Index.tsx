import VCNavbar from "@/components/VCNavbar";
import VCHero from "@/components/VCHero";
import O2OTrinity from "@/components/O2OTrinity";
import StrategicAlpha from "@/components/StrategicAlpha";
import O2O2OVisualizer from "@/components/O2O2OVisualizer";
import NexusDiagnostic from "@/components/NexusDiagnostic";
import VCFooter from "@/components/VCFooter";
import SEOHead from "@/components/SEOHead";
import FamilyOfficeAdvantage from "@/components/FamilyOfficeAdvantage";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corporate Lab Family Office",
  description: "A private family office investing patient capital, technical time, and strategic resources into AI, Infrastructure, and Capital ventures across the APAC-Global axis.",
  url: "https://corporatelab.io",
};

const Index = () => {
  return (
    <div className="min-h-screen relative bg-background">
      <SEOHead
        title="Corporate Lab Family Office | Architecting the Future Through Private Capital"
        description="A private family office dedicated to the convergence of AI, Infrastructure, and Capital. Patient liquidity and strategic resources to build O2O2O ecosystems from Seed to Series A and beyond."
        path="/"
        jsonLd={jsonLd}
      />
      <VCNavbar />
      <VCHero />
      <O2OTrinity />
      <div id="alpha">
        <StrategicAlpha />
      </div>
      <FamilyOfficeAdvantage />
      <div id="visualizer">
        <O2O2OVisualizer />
      </div>
      <NexusDiagnostic />
      <VCFooter />
    </div>
  );
};

export default Index;
