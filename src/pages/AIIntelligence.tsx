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
    features: [
      "AI readiness assessment",
      "Use case identification and prioritization",
      "Technology stack recommendations",
      "Implementation roadmap and ROI modeling",
    ],
  },
  {
    icon: Cpu,
    title: "AI Tools for SMEs",
    description: "Access our suite of AI-powered tools designed specifically for SMEs — from financial analysis to market intelligence, without enterprise-level complexity or cost.",
    features: [
      "AI-powered financial modeling",
      "Competitive intelligence dashboards",
      "Automated market research reports",
      "Investor sentiment analysis",
    ],
  },
  {
    icon: Lightbulb,
    title: "Future AI Platform Vision",
    description: "We're building the definitive AI intelligence platform for SMEs — combining real-time market data, predictive analytics, and automated advisory in one unified experience.",
    features: [
      "Real-time market opportunity scoring",
      "Predictive funding success modeling",
      "Automated investor matching engine",
      "Cross-market expansion intelligence",
    ],
  },
];

const AIIntelligence = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-hero pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "linear-gradient(hsl(40 90% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(40 90% 50%) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">AI Business Intelligence</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mt-3 mb-6 leading-[1.1]">
              Intelligence That <span className="text-gradient-gold">Drives Decisions</span>
            </h1>
            <p className="text-primary-foreground/60 text-lg leading-relaxed mb-8">
              Harness the power of artificial intelligence to uncover insights, optimize strategy, and accelerate growth — purpose-built for SMEs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/diagnostic" className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-7 py-3.5 rounded-lg font-semibold text-sm hover:shadow-gold transition-all">
                Try AI Diagnostic <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 border border-primary-foreground/20 text-primary-foreground/80 px-7 py-3.5 rounded-lg font-semibold text-sm hover:border-gold/40 hover:text-gold transition-all">
                Learn More
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="space-y-20">
            {offerings.map((o, i) => (
              <motion.div
                key={o.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid lg:grid-cols-2 gap-12 items-center"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-5">
                    <o.icon size={24} className="text-gold" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">{o.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{o.description}</p>
                  <ul className="space-y-3">
                    {o.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-card rounded-2xl border border-border/50 p-8 shadow-card ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="space-y-4">
                    {o.features.map((f, fi) => (
                      <div key={fi} className="flex items-center gap-4 p-3 rounded-lg bg-background">
                        <div className="w-8 h-8 rounded bg-gold/10 flex items-center justify-center">
                          <Zap size={14} className="text-gold" />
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

      {/* Vision banner */}
      <section className="py-24 bg-hero">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto"
          >
            <LineChart size={32} className="text-gold mx-auto mb-4" />
            <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
              The Future of SME Intelligence
            </h2>
            <p className="text-primary-foreground/50 mb-8">
              We're building the AI platform that will redefine how SMEs make strategic decisions. Get early access by starting with our free diagnostic.
            </p>
            <Link to="/diagnostic" className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-8 py-4 rounded-lg font-semibold text-sm hover:shadow-gold transition-all">
              Start Free Diagnostic <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AIIntelligence;
