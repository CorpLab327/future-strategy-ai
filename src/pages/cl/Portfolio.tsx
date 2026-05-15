import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";
const Portfolio = () => (
  <PageShell title="Portfolio & Case Studies | Corporate Lab" description="Selected portfolio activities across renewable energy, AI infrastructure and the future economies they enable." path="/portfolio">
    <PageHero eyebrow="Portfolio & Case Studies" title={<>A small number of <span className="text-gradient-blue">deliberate bets</span>.</>}
      subtitle="We don't build a portfolio for breadth. We build it to express the thesis — concentrated, long-horizon, and structurally interconnected." />
    <ContentSection eyebrow="Selected activities" heading="Across the matrix." accent="accent"
      items={[
        { title:"APAC solar platform", body:"Multi-asset utility-scale solar platform deployed across two markets, paired with grid storage." },
        { title:"Energy intelligence stack", body:"AI optimization layer deployed across an operator's renewable portfolio, lifting effective yield." },
        { title:"Carbon market vehicle", body:"Compliant origination and placement vehicle for high-integrity carbon credits in the region." },
        { title:"AI compute alliance", body:"Strategic relationship with frontier AI infrastructure team on co-located, energy-paired compute." },
        { title:"Smart-city pilot", body:"Government-partnered pilot integrating solar, storage, mobility and urban data systems." },
        { title:"Frontier-tech ventures", body:"Selective venture exposure into Web3, robotics and future-mobility teams aligned with the matrix." },
      ]} />
  </PageShell>
);
export default Portfolio;
