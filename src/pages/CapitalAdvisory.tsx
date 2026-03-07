import { motion } from "framer-motion";
import { Landmark, BarChart3, FileText, TrendingUp, Shield, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Landmark,
    title: "Fundraising Preparation",
    description: "We prepare your business for investor scrutiny — from pitch decks and financial models to due diligence readiness. Our AI tools benchmark your metrics against industry standards.",
    features: [
      "Pitch deck design and narrative strategy",
      "Financial model development and stress testing",
      "Investor targeting and warm introductions",
      "Due diligence preparation and data room setup",
    ],
  },
  {
    icon: BarChart3,
    title: "Capital Structuring",
    description: "Optimize your capital stack with the right mix of equity, debt, and alternative financing. We model scenarios to maximize founder value while minimizing dilution.",
    features: [
      "Equity vs. debt analysis",
      "Convertible note and SAFE structuring",
      "Bridge financing strategy",
      "Cap table optimization",
    ],
  },
  {
    icon: TrendingUp,
    title: "SME Financial Strategy",
    description: "Beyond fundraising — we help SMEs build sustainable financial operations. From cash flow management to exit planning, our advisory covers the full lifecycle.",
    features: [
      "Cash flow forecasting and management",
      "Unit economics optimization",
      "Revenue model design",
      "Exit strategy and valuation planning",
    ],
  },
];

const CapitalAdvisory = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="bg-hero pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: "radial-gradient(hsl(40 90% 50%) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }} />
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">Capital Advisory</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mt-3 mb-6 leading-[1.1]">
              Strategic Capital for <span className="text-gradient-gold">Ambitious SMEs</span>
            </h1>
            <p className="text-primary-foreground/60 text-lg leading-relaxed mb-8">
              From fundraising preparation to capital structuring, we provide end-to-end advisory services that help SMEs secure the right funding at the right terms.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-7 py-3.5 rounded-lg font-semibold text-sm hover:shadow-gold transition-all">
                Discuss Your Raise <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/diagnostic" className="inline-flex items-center gap-2 border border-primary-foreground/20 text-primary-foreground/80 px-7 py-3.5 rounded-lg font-semibold text-sm hover:border-gold/40 hover:text-gold transition-all">
                Free Capital Readiness Check
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="space-y-20">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center mb-5">
                    <s.icon size={24} className="text-gold" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">{s.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{s.description}</p>
                  <ul className="space-y-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-gold mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-card rounded-2xl border border-border/50 p-8 shadow-card ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="space-y-4">
                    {s.features.map((f, fi) => (
                      <div key={fi} className="flex items-center gap-4 p-3 rounded-lg bg-background">
                        <div className="w-8 h-8 rounded bg-gold/10 flex items-center justify-center text-gold font-display font-bold text-xs">
                          {fi + 1}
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

      {/* CTA */}
      <section className="py-24 bg-hero">
        <div className="container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto"
          >
            <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
              Ready to Raise Capital?
            </h2>
            <p className="text-primary-foreground/50 mb-8">
              Let's discuss your funding goals and create a strategy to get you there.
            </p>
            <Link to="/contact" className="group inline-flex items-center gap-2 bg-gradient-gold text-accent-foreground px-8 py-4 rounded-lg font-semibold text-sm hover:shadow-gold transition-all">
              Book a Call <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CapitalAdvisory;
