import { motion } from "framer-motion";
import { Building2, Sun, Wrench, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const services = [
  {
    icon: Building2,
    title: "Building Acquisition Consulting",
    description: "Strategic property acquisition consulting for commercial and residential developments. End-to-end advisory from deal sourcing strategy to closing guidance.",
  },
  {
    icon: Wrench,
    title: "Renovation Project Advisory",
    description: "Consulting on value-add renovation and repositioning of existing assets. We advise on transforming underperforming properties into high-yield opportunities.",
  },
  {
    icon: Sun,
    title: "Solar Energy Consulting",
    description: "Strategic consulting on solar farm project planning and development. Clean energy advisory with attractive long-term return projections.",
  },
  {
    icon: Zap,
    title: "Large-Scale Energy Advisory",
    description: "Consulting on renewable energy infrastructure at scale. From project planning guidance through construction advisory to operational strategy.",
  },
];

const Infrastructure = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Infrastructure Consulting | Corporate Lab by Suenos Group Co."
        description="Strategic consulting on property transactions, renovation, solar farms, and renewable energy infrastructure projects."
        path="/infrastructure"
      />
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-hero" />
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: "linear-gradient(hsl(217 91% 60% / 0.4) 1px, transparent 1px), linear-gradient(90deg, hsl(217 91% 60% / 0.4) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">Infrastructure</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-primary-foreground mt-3 mb-6 leading-tight">
              Infrastructure <span className="text-gradient-accent">Development</span>
            </h1>
            <p className="text-primary-foreground/50 text-lg leading-relaxed font-light mb-8">
              Building acquisition consulting, renovation advisory, solar farms, and large-scale renewable energy strategy across global markets.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-7 py-3 rounded-md font-semibold text-sm shadow-accent transition-all"
            >
              Discuss a Project Strategy <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-28 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card border border-border/50 rounded-xl p-8 hover-lift hover:border-ice/20"
              >
                <div className="w-12 h-12 rounded-lg bg-ice/10 flex items-center justify-center mb-6">
                  <s.icon size={22} className="text-ice" />
                </div>
                <h3 className="font-display text-xl font-semibold text-card-foreground mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-light">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Infrastructure;
