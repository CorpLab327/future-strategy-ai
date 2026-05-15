import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";
const Vision = () => (
  <PageShell title="Vision & Philosophy | Corporate Lab" description="Energy is the root of future civilization. The Corporate Lab thesis on renewable infrastructure as the operating system of the next century." path="/vision">
    <PageHero eyebrow="Vision & Philosophy" title={<>Energy is the <span className="text-gradient-yellow">root</span> of future civilization.</>}
      subtitle="Most see panels and turbines as hardware. We see the substrate of every intelligent system, every smart city, every economy still to be built." />
    <ContentSection eyebrow="Principles" heading={<>How we think about the next <span className="text-gradient-blue">100 years</span>.</>} variant="list"
      items={[
        { title:"Energy first", body:"Every credible model of the future — AI, mobility, urbanization, even monetary systems — eventually reduces to a question of available, dispatchable, clean energy." },
        { title:"Infrastructure compounds", body:"Hard assets that produce, store and route energy compound for decades. We invest with the patience appropriate to that horizon." },
        { title:"Intelligence amplifies", body:"AI does not replace infrastructure — it multiplies its yield. We back the layer that makes physical assets self-optimizing." },
        { title:"Bridge two worlds", body:"Our edge is operating fluently between energy operators and frontier technology builders." },
      ]} />
  </PageShell>
);
export default Vision;
