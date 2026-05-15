import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";
const AIEnergy = () => (
  <PageShell title="AI × Energy Convergence | Corporate Lab" description="Where AI and energy converge — intelligence is the highest-value form of energy expenditure." path="/ai-energy">
    <PageHero eyebrow="AI × Energy" title={<>Intelligence is the highest-value <span className="text-gradient-blue">use of energy</span>.</>}
      subtitle="A trained model is, materially, megawatt-hours rearranged into capability. We invest where these two curves meet." />
    <ContentSection eyebrow="The convergence" heading={<>Where the <span className="text-gradient-blue">two stacks</span> meet.</>} variant="list" accent="primary"
      items={[
        { title:"Compute is energy", body:"Training and inference are the largest, fastest-growing buyers of clean firm power on the planet. Every AI roadmap is, in disguise, an energy roadmap." },
        { title:"Energy is data", body:"Generation, storage and grid assets emit telemetry continuously. Models that learn from this data extract measurable yield." },
        { title:"Co-located infrastructure", body:"We back data center developments paired with on-site or contracted renewable generation — an unfair structural advantage." },
        { title:"Sovereign compute", body:"Governments are realizing that compute capacity is now national infrastructure. We sit at this conversation." },
      ]} />
  </PageShell>
);
export default AIEnergy;
