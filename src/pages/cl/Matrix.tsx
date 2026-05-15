import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import InvestmentMatrix from "@/components/cl/InvestmentMatrix";
import EcosystemDiagram from "@/components/cl/EcosystemDiagram";
const Matrix = () => (
  <PageShell title="Investment Matrix | Above & Below the Panel" description="The Corporate Lab investment matrix: 板上 (renewable infrastructure) and 板下 (the future economies it powers)." path="/matrix">
    <PageHero eyebrow="Investment Matrix" title={<><span className="text-gradient-yellow">板上</span> & <span className="text-gradient-green">板下</span><br/>Above & Below the Panel.</>}
      subtitle="Our portfolio is structured around a single insight: the panel is the boundary between energy and economy. We invest on both sides of it." ctaLabel="Access the Strategic Deck" ctaTo="/#deck" />
    <InvestmentMatrix /><EcosystemDiagram />
  </PageShell>
);
export default Matrix;
