import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";
import GatedDeckSection from "@/components/cl/GatedDeckSection";
const Partnerships = () => (
  <PageShell title="Strategic Partnerships | Corporate Lab" description="How we partner with operators, governments, institutional investors and frontier technology builders." path="/partnerships">
    <PageHero eyebrow="Strategic Partnerships" title={<>Capital is necessary. <span className="text-gradient-blue">Partnership</span> is the alpha.</>}
      subtitle="We work with a small number of partners over very long horizons — operators, governments, institutional investors and frontier technology teams." />
    <ContentSection eyebrow="Who we partner with" heading="The Lab's network."
      items={[
        { title:"Renewable operators", body:"Project developers and IPPs in solar, storage and grid systems across APAC and the GCC." },
        { title:"Governments & municipalities", body:"Sovereign and city partners structuring long-tenor energy, mobility and digital infrastructure." },
        { title:"Institutional investors", body:"Family offices, sovereigns and pensions co-investing alongside us into infrastructure-grade opportunities." },
        { title:"AI infrastructure builders", body:"Compute, model and data-center teams that need power, capital and strategic ground cover." },
        { title:"ESG project sponsors", body:"Carbon, biodiversity and transition teams looking for serious capital partners and structuring help." },
        { title:"Web3 & frontier tech", body:"Selective partnerships with builders extending energy and infrastructure on-chain." },
      ]} />
    <GatedDeckSection />
  </PageShell>
);
export default Partnerships;
