import VCNavbar from "@/components/VCNavbar";
import VCHero from "@/components/VCHero";
import IndustryFocusSection from "@/components/IndustryFocusSection";
import DeploymentStages from "@/components/DeploymentStages";
import ReadinessEngine from "@/components/ReadinessEngine";
import VCFooter from "@/components/VCFooter";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corporate Lab",
  description: "Capital fund deploying into AI-native systems and critical infrastructure.",
  url: "https://corporatelab.io",
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Corporate Lab | Fueling the Backbone of Intelligence"
        description="Capital fund deploying into AI-native systems and the critical infrastructure that powers them — from autonomous agents to compute orchestration."
        path="/"
        jsonLd={jsonLd}
      />
      <VCNavbar />
      <VCHero />
      <IndustryFocusSection />
      <DeploymentStages />
      <ReadinessEngine />
      <VCFooter />
    </div>
  );
};

export default Index;
