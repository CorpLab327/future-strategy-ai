import { motion } from "framer-motion";
import { Landmark, BarChart3, TrendingUp, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    icon: Landmark,
    title: "Fundraising Preparation",
    description: "We prepare your business for investor scrutiny — from pitch decks and financial models to due diligence readiness. Our AI tools benchmark your metrics against industry standards.",
    features: ["Pitch deck design and narrative strategy", "Financial model development and stress testing", "Investor targeting and warm introductions", "Due diligence preparation and data room setup"],
  },
  {
    icon: BarChart3,
    title: "Capital Structuring",
    description: "Optimize your capital stack with the right mix of equity, debt, and alternative financing. We model scenarios to maximize founder value while minimizing dilution.",
    features: ["Equity vs. debt analysis", "Convertible note and SAFE structuring", "Bridge financing strategy", "Cap table optimization"],
  },
  {
    icon: TrendingUp,
    title: "SME Financial Strategy",
    description: "Beyond fundraising — we help SMEs build sustainable financial operations. From cash flow management to exit planning, our advisory covers the full lifecycle.",
    features: ["Cash flow forecasting and management", "Unit economics optimization", "Revenue model design", "Exit strategy and valuation planning"],
  },
];

const CapitalAdvisory = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-hero pt-36 pb-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "radial-gradient(hsl(210 100% 55%) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />
        <div className="container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-cyan text-[11px] font-semibold tracking-widest uppercase">Capital Strategy</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-primary-foreground mt-3 mb-6 leading-[1.08]">
              Strategic Capital for{" "}
              <span className="text-gradient-accent">Ambitious SMEs</span>
            </h1>
            <p className="text-primary-foreground/50 text-lg leading-relaxed mb-8 font-light">
              From fundraising preparation to capital structuring, we provide end-to-end advisory services that help SMEs secure the right funding at the right terms.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="group btn-glow inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-7 py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all">
                Discuss Your Raise <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/diagnostic" className="inline-flex items-center gap-2 border border-primary-foreground/15 text-primary-foreground/70 px-7 py-3 rounded-md font-medium text-sm hover:border-ice/30 hover:text-ice transition-all">
                Capital Readiness Check
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-28 bg-background">
        <div className="container">
          <div className="space-y-24">
            {services.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid lg:grid-cols-2 gap-16 items-center">
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="w-10 h-10 rounded-md bg-ice/8 flex items-center justify-center mb-5">
                    <s.icon size={20} className="text-ice" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4 leading-tight">{s.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6 font-light">{s.description}</p>
                  <ul className="space-y-3">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle size={14} className="text-ice mt-0.5 shrink-0" />
                        <span className="text-sm text-muted-foreground font-light">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`bg-card rounded-xl border border-border/50 p-8 shadow-card ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="space-y-3">
                    {s.features.map((f, fi) => (
                      <div key={fi} className="flex items-center gap-4 p-3 rounded-lg bg-background">
                        <div className="w-7 h-7 rounded bg-ice/8 flex items-center justify-center text-ice font-display font-bold text-[11px]">{fi + 1}</div>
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
            <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4 leading-tight">Ready to Raise Capital?</h2>
            <p className="text-primary-foreground/40 mb-8 font-light">Let's discuss your funding goals and create a strategy to get you there.</p>
            <Link to="/contact" className="group btn-glow inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:shadow-accent transition-all">
              Book a Call <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CapitalAdvisory;
