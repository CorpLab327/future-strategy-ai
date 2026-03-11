import { motion } from "framer-motion";
import { Brain, Cpu, LineChart, Lightbulb, Zap, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const offerings = [
  {
    icon: Brain,
    title: "AI Strategy Consulting",
    description: "We help SMEs identify where AI can create the most business value — from operations to customer experience. No hype, just practical implementation roadmaps.",
    features: ["AI readiness assessment", "Use case identification and prioritization", "Technology stack recommendations", "Implementation roadmap and ROI modeling"],
  },
  {
    icon: Cpu,
    title: "AI Tools for SMEs",
    description: "Access our suite of AI-powered tools designed specifically for SMEs — from financial analysis to market intelligence, without enterprise-level complexity or cost.",
    features: ["AI-powered financial modeling", "Competitive intelligence dashboards", "Automated market research reports", "Investor sentiment analysis"],
  },
  {
    icon: Lightbulb,
    title: "Future AI Platform Vision",
    description: "We're building the definitive AI intelligence platform for SMEs — combining real-time market data, predictive analytics, and automated advisory in one unified experience.",
    features: ["Real-time market opportunity scoring", "Predictive funding success modeling", "Automated investor matching engine", "Cross-market expansion intelligence"],
  },
];

const AIIntelligence = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-hero pt-36 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(hsl(210 100% 55%) 1px, transparent 1px), linear-gradient(90deg, hsl(210 100% 55%) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">AI Innovation</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary-foreground mt-3 mb-6 leading-[1.08]">
              Intelligence That{" "}
              <span className="text-gradient-accent">Drives Decisions</span>
            </h1>
            <p className="text-primary-foreground/50 text-lg leading-relaxed mb-8 font-light">
              Harness the power of artificial intelligence to uncover insights, optimize strategy, and accelerate growth — purpose-built for SMEs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/diagnostic" className="group btn-glow inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-7 py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all">
                Try AI Diagnostic <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 border border-primary-foreground/15 text-primary-foreground/70 px-7 py-3 rounded-md font-medium text-sm hover:border-ice/30 hover:text-ice transition-all">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-28 bg-background">
        <div className="container">
          <div className="space-y-24">
            {offerings.map((o, i) => (
              <motion.div key={o.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid lg:grid-cols-2 gap-16 items-center">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-10 h-10 rounded-md bg-ice/8 flex items-center justify-center mb-5">
                    <o.icon size={20} className="text-ice" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-tight">{o.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6 font-light">{o.description}</p>
                  <ul className="space-y-3">
                    {o.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle size={14} className="text-ice mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground font-light">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-card rounded-xl border border-border/50 p-8 shadow-card ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="space-y-3">
                    {o.features.map((f, fi) => (
                      <div key={fi} className="flex items-center gap-4 p-3 rounded-lg bg-background">
                        <div className="w-7 h-7 rounded bg-ice/8 flex items-center justify-center">
                          <Zap size={12} className="text-ice" />
                        </div>
                        <span className="text-sm text-foreground font-medium">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-hero">
        <div className="container text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-xl mx-auto">
            <LineChart size={28} className="text-ice mx-auto mb-4" />
            <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4 leading-tight">The Future of SME Intelligence</h2>
            <p className="text-primary-foreground/40 mb-8 font-light">We're building the AI platform that will redefine how SMEs make strategic decisions.</p>
            <Link to="/diagnostic" className="group btn-glow inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:shadow-accent transition-all">
              Start Free Diagnostic <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AIIntelligence;
