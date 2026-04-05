import VCNavbar from "@/components/VCNavbar";
import VCHero from "@/components/VCHero";
import O2OTrinity from "@/components/O2OTrinity";
import APACBridge from "@/components/APACBridge";
import NexusDiagnostic from "@/components/NexusDiagnostic";
import VCFooter from "@/components/VCFooter";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corporate Lab Strategic Fund",
  description: "Strategic Infrastructure Foundry investing capital, technical time, and resources into AI & Infrastructure (O2O2O) ventures across the APAC-Global axis.",
  url: "https://corporatelab.io",
};

const Index = () => {
  return (
    <div className="min-h-screen relative bg-background">
      <SEOHead
        title="Corporate Lab Strategic Fund | Architecting the Global O2O Ecosystem"
        description="A Strategic Infrastructure Foundry investing capital, technical time, and resources into AI & Infrastructure ventures. Scaling Seed and Series A to Series B across the APAC-Global axis."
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
