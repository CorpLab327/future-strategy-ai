import VCNavbar from "@/components/VCNavbar";
import VCHero from "@/components/VCHero";
import O2OTrinity from "@/components/O2OTrinity";
import StrategicAlpha from "@/components/StrategicAlpha";
import O2O2OVisualizer from "@/components/O2O2OVisualizer";
import NexusDiagnostic from "@/components/NexusDiagnostic";
import VCFooter from "@/components/VCFooter";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corporate Lab Strategic Fund",
  description: "A Strategic Infrastructure Foundry investing capital, technical time, and resources into AI & Infrastructure ventures across the APAC-Global axis.",
  url: "https://corporatelab.io",
};

const Index = () => {
  return (
    <div className="min-h-screen relative bg-background">
      <SEOHead
        title="Corporate Lab Strategic Fund | Scaling the O2O2O Ecosystem"
        description="A Strategic Partner investing capital, technical expertise, and dedicated time into AI & Infrastructure. Guiding ventures from Seed to Series A, architecting the bridge to Series B."
        path="/"
        jsonLd={jsonLd}
      />
      <VCNavbar />
      <VCHero />
      <O2OTrinity />
      <div id="alpha">
        <StrategicAlpha />
      </div>
      <div id="visualizer">
        <O2O2OVisualizer />
      </div>
      <NexusDiagnostic />
      <VCFooter />
    </div>
  );
};

export default Index;
