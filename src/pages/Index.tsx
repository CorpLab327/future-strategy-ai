import VCNavbar from "@/components/VCNavbar";
import VCHero from "@/components/VCHero";
import ThesisSection from "@/components/ThesisSection";
import PortfolioSection from "@/components/PortfolioSection";
import PhilosophySection from "@/components/PhilosophySection";
import InquirySection from "@/components/InquirySection";
import VCFooter from "@/components/VCFooter";
import SEOHead from "@/components/SEOHead";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Corporate Lab",
  description: "Venture capital and strategic consultancy at the intersection of AI, infrastructure, and scalable capital.",
  url: "https://corporatelab.io",
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Corporate Lab | Intelligence is the New Capital"
        description="Venture capital and strategic consultancy partnering with visionary founders building at the intersection of AI, infrastructure, and scalable capital."
        path="/"
        jsonLd={jsonLd}
      />
      <VCNavbar />
      <VCHero />
      <ThesisSection />
      <PortfolioSection />
      <PhilosophySection />
      <InquirySection />
      <VCFooter />
    </div>
  );
};

export default Index;
