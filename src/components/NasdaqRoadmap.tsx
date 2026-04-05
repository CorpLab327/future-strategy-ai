import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, TrendingUp, Building2, BarChart3, Shield, CheckCircle } from "lucide-react";

const stages = [
  {
    id: "seed",
    label: "Seed / Pre-Seed",
    icon: Rocket,
    services: [
      { title: "AI Business Diagnostic", desc: "Free AI-powered analysis of your startup's market fit, scalability, and capital readiness." },
      { title: "Company Valuation Estimator", desc: "Use our interactive tool to benchmark your valuation against sector multiples." },
      { title: "Strategic Advisory", desc: "Early-stage consulting on corporate structure and investor narrative." },
    ],
  },
  {
    id: "seriesA",
    label: "Series A / B",
    icon: TrendingUp,
    services: [
      { title: "Investor Introduction Strategy", desc: "Strategic referral to our curated network of institutional investors and family offices." },
      { title: "Capital Markets Consulting", desc: "Strategic guidance on optimal fundraise structure and valuation positioning." },
      { title: "AI Infrastructure Advisory", desc: "Consulting on custom model training and AI centre scoping for product differentiation." },
    ],
  },
  {
    id: "growth",
    label: "Growth / Pre-IPO",
    icon: Building2,
    services: [
      { title: "Nasdaq Listing Consulting", desc: "Strategic consulting on listing requirements, underwriter selection, and regulatory compliance readiness." },
      { title: "ROI Projection Modelling", desc: "Capital markets calculator showing projected valuation scenarios post-listing." },
      { title: "Solar Infrastructure Advisory", desc: "Consulting on adding agrivoltaic assets to your portfolio for ESG scoring and revenue diversification." },
    ],
  },
  {
    id: "ipo",
    label: "IPO / Public",
    icon: BarChart3,
    services: [
      { title: "Post-IPO Advisory", desc: "Ongoing consulting for maintaining market confidence and institutional relationships." },
      { title: "HK Real Estate Strategy", desc: "Strategic consulting on property investment in Hong Kong commercial and luxury segments." },
      { title: "AI Operations Consulting", desc: "Advisory on enterprise-grade AI infrastructure with dedicated compute and solar-powered data centres." },
    ],
  },
];

const NasdaqRoadmap = () => {
  const [activeStage, setActiveStage] = useState("seed");
  const active = stages.find((s) => s.id === activeStage)!;

  return (
    <section className="py-28 bg-background relative overflow-hidden">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-accent text-[11px] font-semibold tracking-widest uppercase">Your Path</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-3 leading-tight">
            Nasdaq Roadmap
          </h2>
          <p className="text-muted-foreground leading-relaxed font-light">
            Select your current stage to see how Corporate Lab Strategic Fund can consult on accelerating your journey toward a public listing.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-[240px_1fr] gap-10">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-4 bottom-4 w-px bg-border" />

            <div className="space-y-0">
              {stages.map((stage, i) => {
                const isActive = stage.id === activeStage;
                const isPast = stages.findIndex((s) => s.id === activeStage) > i;

                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(stage.id)}
                    className={`relative flex items-center gap-4 w-full text-left py-5 px-2 rounded-lg transition-all group ${
                      isActive ? "bg-accent/5" : "hover:bg-muted/30"
                    }`}
                  >
                    <div
                      className={`relative z-10 w-10 h-10 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        isActive
                          ? "border-accent bg-accent text-accent-foreground shadow-md"
                          : isPast
                          ? "border-accent/40 bg-accent/10 text-accent"
                          : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      {isPast ? (
                        <CheckCircle size={16} />
                      ) : (
                        <stage.icon size={16} />
                      )}
                    </div>
                    <div>
                      <p className={`text-sm font-semibold transition-colors ${
                        isActive ? "text-accent" : "text-foreground"
                      }`}>
                        {stage.label}
                      </p>
                      {isActive && (
                        <p className="text-[10px] text-accent uppercase tracking-widest mt-0.5">Current Stage</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Services Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 mb-6">
                <active.icon size={18} className="text-accent" />
                <h3 className="font-display text-xl font-bold text-foreground">{active.label}</h3>
                <Shield size={14} className="text-accent ml-auto" />
                <span className="text-[10px] text-accent font-semibold uppercase tracking-widest">
                  {active.services.length} Services
                </span>
              </div>

              {active.services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card rounded-xl border border-border/50 p-5 shadow-sm hover:shadow-elevated transition-shadow"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent/8 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle size={14} className="text-accent" />
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-semibold text-card-foreground mb-1">{service.title}</h4>
                      <p className="text-xs text-muted-foreground font-light leading-relaxed">{service.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default NasdaqRoadmap;
