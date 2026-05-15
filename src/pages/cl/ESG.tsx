import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";
const ESG = () => (
  <PageShell title="ESG & Infrastructure | Corporate Lab" description="Carbon markets, ESG-grade infrastructure and government partnerships." path="/esg">
    <PageHero eyebrow="ESG & Infrastructure" title={<>The <span className="text-gradient-yellow">financial layer</span> of the energy transition.</>}
      subtitle="ESG is not a marketing label here — it is the underwriting framework. Every asset we touch produces measurable, monetizable environmental outcomes." />
    <ContentSection eyebrow="Capabilities" heading="What we build."
      items={[
        { title:"High-integrity carbon", body:"Sourcing, structuring and placement of carbon credits with verifiable, additional outcomes." },
        { title:"ESG financing", body:"Green bonds, sustainability-linked loans and blended finance for infrastructure projects." },
        { title:"Government partnerships", body:"Co-development with municipal and sovereign partners on long-tenor energy and grid projects." },
        { title:"Carbon intelligence", body:"Software for measurement, reporting and optimization of corporate and project-level emissions." },
        { title:"Reporting & assurance", body:"TCFD, ISSB and CSRD-aligned frameworks built directly into operating systems." },
        { title:"Transition advisory", body:"Helping operators and corporates structure credible decarbonization roadmaps." },
      ]} />
  </PageShell>
);
export default ESG;
