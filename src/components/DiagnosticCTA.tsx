import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Sparkles } from "lucide-react";

const DiagnosticCTA = () => {
  return (
    <section className="py-28 bg-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(hsl(210 100% 55%) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-glow opacity-30" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-14 h-14 rounded-xl bg-ice/8 flex items-center justify-center mx-auto mb-6">
            <Brain size={24} className="text-ice" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-4 leading-tight">
            Get Your Free AI Business{" "}
            <span className="text-gradient-accent">Diagnostic</span>
          </h2>
          <p className="text-primary-foreground/45 leading-relaxed mb-10 max-w-lg mx-auto font-light">
            Answer a few questions about your business and receive AI-generated insights on funding readiness, growth opportunities, and strategic priorities.
          </p>
          <Link
            to="/diagnostic"
            className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3.5 rounded-md font-semibold text-sm hover:shadow-accent transition-all"
          >
            <Sparkles size={15} />
            Start Free Diagnostic
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="text-primary-foreground/20 text-xs mt-6 tracking-wide">Takes 2 minutes · No credit card required · Instant AI insights</p>
        </motion.div>
      </div>
    </section>
  );
};

export default DiagnosticCTA;
