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
  name: "Corporate Lab Single Family Office",
  description: "A Single Family Office practicing Intelligence & Infrastructure Management — deploying Operational Alpha across proprietary AI, physical infrastructure, and the O2O2O data feedback loop.",
  url: "https://corporatelab.io",
};

const Index = () => {
  return (
    <div className="min-h-screen relative bg-background">
      <SEOHead
        title="Corporate Lab Single Family Office | Intelligence & Infrastructure Management"
        description="A Single Family Office preserving legacy through future-proof infrastructure. We deploy Operational Alpha — proprietary AI, physical infrastructure, and the data loops that compound them."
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
