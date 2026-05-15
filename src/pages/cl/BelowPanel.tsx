import PageShell from "@/components/cl/PageShell";
import PageHero from "@/components/cl/PageHero";
import ContentSection from "@/components/cl/ContentSection";
const BelowPanel = () => (
  <PageShell title="板下 Below the Panel | Future Economies" description="AI data centers, smart cities, Web3, mobility, robotics, future hospitality." path="/below-panel">
    <PageHero eyebrow="板下 — Below the Panel" title={<>We invest in <span className="text-gradient-green">what renewable energy enables</span>.</>}
      subtitle="The industries and ecosystems that only exist because clean energy makes them possible — from AI factories to electrified cities to programmable economies." />
    <ContentSection eyebrow="Sectors" heading={<>Powered by the <span className="text-gradient-green">grid we build</span>.</>} accent="accent"
      items={[
        { title:"AI data centers", body:"Co-located, energy-paired compute infrastructure for the next generation of training and inference." },
        { title:"Smart cities", body:"Sensor, software and energy systems that make urban operations programmable end-to-end." },
        { title:"Commercial real estate", body:"Energy-positive buildings and campuses with embedded carbon and yield intelligence." },
        { title:"Mobility systems", body:"Charging networks, depot electrification, fleet software and adjacent EV infrastructure." },
        { title:"Web3 ecosystems", body:"On-chain markets for energy, carbon and infrastructure-backed assets." },
        { title:"Robotics & smart logistics", body:"Autonomous warehousing, port and last-mile platforms — power-hungry, software-defined." },
        { title:"Agriculture & food systems", body:"Vertical farming and CEA backed by clean power." },
        { title:"Future hospitality & lifestyle", body:"Hotels, stadiums and experience venues engineered with F1-grade precision and clean energy." },
        { title:"Entertainment ecosystems", body:"Sports, esports, racing and live experience platforms with sponsorship and IP upside." },
      ]} />
  </PageShell>
);
export default BelowPanel;
