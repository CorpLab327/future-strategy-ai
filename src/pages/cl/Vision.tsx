import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";

const Vision = () => (
  <PageShell
    title="Vision & Philosophy | Corporate Lab"
    description="Energy is the root of future civilization. The Corporate Lab thesis on renewable infrastructure as the operating system of the next century."
    path="/vision"
  >
    <PageHero
      eyebrow="Vision & Philosophy"
      title={<>Energy is the <span className="text-gradient-yellow">root</span> of future civilization.</>}
      subtitle="Most see panels and turbines as hardware. We see the substrate of every intelligent system, every smart city, every economy still to be built."
    />
    <ContentSection
      eyebrow="Principles"
      heading={<>How we think about the next <span className="text-gradient-blue">100 years</span>.</>}
      variant="list"
      items={[
        { title: "Energy first", body: "Every credible model of the future — AI, mobility, urbanization, even monetary systems — eventually reduces to a question of available, dispatchable, clean energy." },
        { title: "Infrastructure compounds", body: "Hard assets that produce, store and route energy compound for decades. We invest with the patience appropriate to that horizon." },
        { title: "Intelligence amplifies", body: "AI does not replace infrastructure — it multiplies its yield. We back the layer that makes physical assets self-optimizing." },
        { title: "Bridge two worlds", body: "Our edge is operating fluently between energy operators and frontier technology builders. Few partners can hold both maps in mind at once." },
      ]}
    />
    <ContentSection
      eyebrow="The founder's lens"
      heading={<>From <span className="text-gradient-yellow">solar floors</span> to <span className="text-gradient-blue">AI ecosystems</span>.</>}
      intro="Our founding family operates at origin in the renewable energy industry — manufacturing, deploying and financing the panels themselves. The next generation extends that base into AI, digital transformation, Web3, branding and ecosystem design."
      items={[
        { title: "Operator DNA", body: "We have built, financed and operated the assets at the foundation of the stack." },
        { title: "Founder hands", body: "Active in AI, digital, Web3, branding and venture design today." },
        { title: "Family horizon", body: "Capital deployed at multi-generational time horizons, not fund cycles." },
      ]}
    />
  </PageShell>
);

export default Vision;