import { motion } from "framer-motion";
import { ArrowRight, Sun, Cpu } from "lucide-react";
import { Link } from "react-router-dom";

const above = ["Solar infrastructure","Battery & energy storage","Smart grid systems","Government PPAs","Carbon credits & ESG financing","Energy tokenization","Power optimization & intelligence"];
const below = ["AI data centers","Smart cities & buildings","Mobility & robotics","Web3 ecosystems","Smart logistics & agriculture","Future hospitality & lifestyle","F1-grade engineering ecosystems"];

const InvestmentMatrix = () => (
  <section className="relative py-32 lg:py-40 bg-panel border-y border-border overflow-hidden">
    <div className="absolute inset-0 grid-backdrop-fine opacity-30 pointer-events-none" />
    <div className="container max-w-7xl px-6 relative">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
        <div>
          <p className="eyebrow mb-5">02 — Investment Matrix</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl">
            <span className="text-gradient-yellow">板上</span> & <span className="text-gradient-green">板下</span>
            <br/><span className="text-foreground/80 font-normal text-3xl sm:text-4xl">Above &amp; Below the Panel.</span>
          </h2>
        </div>
        <p className="text-sm text-muted-foreground max-w-md leading-relaxed">Our portfolio is structured around a single insight: the panel is the boundary between energy and economy. We invest on both sides of it.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        <motion.div initial={{opacity:0,x:-30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.8}}
          className="relative bg-card border border-border rounded-lg p-8 lg:p-10 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1" style={{background:"var(--gradient-yellow)"}} />
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-glow-yellow opacity-60" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-md bg-highlight/15 border border-highlight/30 flex items-center justify-center"><Sun className="text-highlight" size={18} /></div>
              <div><p className="font-mono text-[11px] tracking-[0.25em] uppercase text-highlight">板上</p><h3 className="font-display text-2xl font-bold">Above the Panel</h3></div>
            </div>
            <p className="text-[13px] text-muted-foreground leading-relaxed mb-7 max-w-sm">Renewable energy infrastructure and the systems that generate, store, and monetize power.</p>
            <ul className="space-y-2.5">{above.map(i => <li key={i} className="flex items-start gap-3 text-sm text-foreground/90"><span className="mt-2 w-1 h-1 rounded-full bg-highlight shrink-0" />{i}</li>)}</ul>
            <p className="mt-8 pt-6 border-t border-border text-[13px] text-foreground italic">"We invest in the infrastructure that powers the future."</p>
            <Link to="/above-panel" className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-highlight hover:gap-3 transition-all">Explore 板上 <ArrowRight size={13} /></Link>
          </div>
        </motion.div>
        <motion.div initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.8,delay:0.15}}
          className="relative bg-card border border-border rounded-lg p-8 lg:p-10 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1" style={{background:"var(--gradient-green)"}} />
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-gradient-glow-green opacity-60" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-md bg-accent/15 border border-accent/30 flex items-center justify-center"><Cpu className="text-accent" size={18} /></div>
              <div><p className="font-mono text-[11px] tracking-[0.25em] uppercase text-accent">板下</p><h3 className="font-display text-2xl font-bold">Below the Panel</h3></div>
            </div>
            <p className="text-[13px] text-muted-foreground leading-relaxed mb-7 max-w-sm">The industries and ecosystems that only exist because clean energy makes them possible.</p>
            <ul className="space-y-2.5">{below.map(i => <li key={i} className="flex items-start gap-3 text-sm text-foreground/90"><span className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0" />{i}</li>)}</ul>
            <p className="mt-8 pt-6 border-t border-border text-[13px] text-foreground italic">"We invest in what renewable energy enables."</p>
            <Link to="/below-panel" className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-accent hover:gap-3 transition-all">Explore 板下 <ArrowRight size={13} /></Link>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
export default InvestmentMatrix;
