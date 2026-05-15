import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";
const AbovePanel = () => (
  <PageShell title="板上 Above the Panel | Renewable Energy Infrastructure" description="Solar, storage, smart grids, government PPAs, carbon markets, energy tokenization." path="/above-panel">
    <PageHero eyebrow="板上 — Above the Panel" title={<>We invest in the <span className="text-gradient-yellow">infrastructure</span> that powers the future.</>}
      subtitle="Generation, storage, distribution and monetization of clean energy — the assets the rest of the economy quietly depends on." />
    <ContentSection eyebrow="Asset classes" heading={<>What sits <span className="text-gradient-yellow">above</span> the panel.</>}
      items={[
        { title:"Solar infrastructure", body:"Utility-scale, distributed, BIPV and floating solar across priority APAC markets." },
        { title:"Battery & storage", body:"Grid-scale BESS, behind-the-meter storage, and second-life battery integration." },
        { title:"Smart grid systems", body:"Microgrids, virtual power plants and software that orchestrates distributed assets." },
        { title:"Government PPAs", body:"Long-tenor power purchase agreements with sovereign and municipal counterparties." },
        { title:"Carbon credits & ESG financing", body:"High-integrity credits and the structured financing that brings projects to market." },
        { title:"Energy tokenization", body:"Compliant on-chain representation of generation, storage and carbon assets." },
      ]} />
    <ContentSection eyebrow="Our edge" heading={<>Why operators bring projects to <span className="text-gradient-yellow">us first</span>.</>} variant="list" accent="highlight"
      items={[
        { title:"Origin in the industry", body:"Our family's roots are in solar manufacturing and deployment — we read project economics natively." },
        { title:"Patient capital", body:"Multi-generational horizons, not three-year fund cycles. Operators design accordingly." },
        { title:"Cross-border placement", body:"Deep relationships across HK, Singapore, the Middle East and Europe to syndicate and place capital." },
        { title:"Intelligence overlay", body:"Every asset is paired with our AI optimization layer — a structural yield enhancement." },
      ]} />
  </PageShell>
);
export default AbovePanel;
