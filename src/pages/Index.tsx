import VCNavbar from "@/components/VCNavbar";
import VCHero from "@/components/VCHero";
import O2OTrinity from "@/components/O2OTrinity";
import APACBridge from "@/components/APACBridge";
import NexusDiagnostic from "@/components/NexusDiagnostic";
import VCFooter from "@/components/VCFooter";
import EnergyGrid from "@/components/EnergyGrid";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corporate Lab",
  description: "Strategic Infrastructure Foundry deploying sovereign capital into AI, physical infrastructure, and renewable energy.",
  url: "https://corporatelab.io",
};

const Index = () => {
  return (
    <div className="min-h-screen relative">
      <EnergyGrid />
      <SEOHead
        title="Corporate Lab | Architecting the Global O2O Ecosystem"
        description="The Foundry — deploying sovereign capital into the synthesis of AI Intelligence, Physical Infrastructure, and Renewable Energy across the APAC-Global axis."
        path="/"
        jsonLd={jsonLd}
      />
      <VCNavbar />
      <VCHero />
      <O2OTrinity />
      <APACBridge />
      <NexusDiagnostic />
      <VCFooter />
    </div>
  );
};

export default Index;
