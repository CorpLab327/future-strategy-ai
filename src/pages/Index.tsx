import VCNavbar from "@/components/VCNavbar";
import VCHero from "@/components/VCHero";
import ThesisSection from "@/components/cl/ThesisSection";
import ValueStackSection from "@/components/cl/ValueStackSection";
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
      <ThesisSection />
      <ValueStackSection />
      <FamilyOfficeAdvantage />
      <NexusDiagnostic />
      <VCFooter />
    </div>
  );
};

export default Index;
