import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Sparkles, Building2, DollarSign, TrendingUp, Target, AlertCircle } from "lucide-react";

const steps = [
  { icon: Building2, label: "Industry & Revenue" },
  { icon: TrendingUp, label: "Growth Stage" },
  { icon: DollarSign, label: "Capital Needs" },
  { icon: AlertCircle, label: "Challenges" },
  { icon: Target, label: "AI Diagnostic Report" },
];

const DiagnosticCTA = () => {
  return (
    <section className="py-28 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(hsl(210 100% 55%) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-12 h-12 rounded-xl bg-ice/8 flex items-center justify-center mb-6">
              <Brain size={22} className="text-ice" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 leading-tight">
              Get Your Free AI Business{" "}
              <span className="text-gradient-accent">Diagnostic</span>
            </h2>
            <p className="text-primary-foreground/45 leading-relaxed mb-8 font-light">
              Answer questions about your industry, revenue, growth stage, capital needs, and biggest challenges. Our AI engine generates a personalized diagnostic report with strategic insights.
            </p>
            <Link
              to="/diagnostic"
              className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:shadow-accent transition-all"
            >
              <Sparkles size={15} />
              Run Your Free AI Diagnostic
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className="text-primary-foreground/20 text-xs mt-4 tracking-wide">Takes 2 minutes · No credit card required · Instant AI report</p>
          </motion.div>

          {/* Right: Interactive preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-card rounded-xl shadow-elevated p-6 space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <Brain size={16} className="text-ice" />
                <span className="font-display text-sm font-semibold text-card-foreground">How It Works</span>
              </div>
              {steps.map((step, i) => (
                <div
                  key={step.label}
                  className="flex items-center gap-4 p-3 rounded-lg bg-background border border-border/50"
                >
                  <div className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${
                    i === steps.length - 1 ? "bg-gradient-accent shadow-accent" : "bg-ice/8"
                  }`}>
                    <step.icon size={14} className={i === steps.length - 1 ? "text-accent-foreground" : "text-ice"} />
                  </div>
                  <div className="flex-1">
                    <span className="text-sm font-medium text-foreground">{step.label}</span>
                  </div>
                  {i < steps.length - 1 && (
                    <span className="text-[10px] text-muted-foreground/50 font-medium uppercase tracking-wider">Step {i + 1}</span>
                  )}
                  {i === steps.length - 1 && (
                    <span className="text-[10px] text-ice font-semibold uppercase tracking-wider">AI Generated</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DiagnosticCTA;
